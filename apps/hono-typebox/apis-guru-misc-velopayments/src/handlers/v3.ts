import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    '/v3/payees',
    tbValidator('json', CreatePayeesRequestV3Schema),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.Array(CreatePayeesCSVRequestV3Schema, { description: 'CSV File of payee data' }),
        ),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/batch/:batchId',
    tbValidator('param', Type.Object({ batchId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/deltas',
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
    '/v3/payees/payors/:payorId/invitationStatus',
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
    '/v3/payees/:payeeId',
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
    '/v3/payees/:payeeId',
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
    '/v3/payees/:payeeId/invite',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', InvitePayeeRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', UpdatePayeeDetailsRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Type.String({
          format: 'uuid',
          examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
        }),
      }),
    ),
    tbValidator('json', UpdateRemoteIdRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments',
    tbValidator(
      'query',
      Type.Object({
        payeeId: Type.Optional(Type.String({ format: 'uuid' })),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        payorName: Type.Optional(Type.String()),
        remoteId: Type.Optional(Type.String()),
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
    '/v3/paymentaudit/payments/:paymentId',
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
    '/v3/paymentaudit/payouts',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.String({ format: 'uuid' }),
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
    '/v3/paymentaudit/payouts/:payoutId',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        remoteId: Type.Optional(Type.String()),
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
    '/v3/paymentaudit/transactions',
    tbValidator(
      'query',
      Type.Object({
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        startDate: Type.Optional(Type.String({ format: 'date' })),
        endDate: Type.Optional(Type.String({ format: 'date' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts',
    tbValidator('json', CreatePayoutRequestV3Schema),
    tbValidator(
      'form',
      Type.Object({
        file: Type.Optional(
          Type.Array(
            Type.Object(
              {
                amount: Codec(
                  Type.Refine(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                    (value) => Number(value) >= 1,
                    () => 'must be >= 1',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                currency: Type.String({
                  pattern: '^[A-Z]{3}$',
                  minLength: 3,
                  maxLength: 3,
                  description:
                    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                  examples: ['USD'],
                }),
                paymentMemo: Type.Optional(
                  Type.String({
                    minLength: 0,
                    maxLength: 40,
                    description:
                      '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                    examples: ['my memo'],
                  }),
                ),
                paymentMetadata: Type.Optional(
                  Type.String({
                    minLength: 0,
                    maxLength: 512,
                    description:
                      '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                    examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                  }),
                ),
                payorPaymentId: Type.Optional(
                  Type.String({
                    minLength: 0,
                    maxLength: 40,
                    description: 'A reference identifier for the payor for the given payee payment',
                    examples: ['123211321ABSD'],
                  }),
                ),
                remoteId: Type.String({
                  minLength: 1,
                  maxLength: 100,
                  description: 'Your identifier for the payee',
                  examples: ['remoteId1234'],
                }),
                remoteSystemId: Type.Optional(
                  Type.String({
                    minLength: 1,
                    maxLength: 100,
                    description:
                      '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                  }),
                ),
                sourceAccountName: Type.String({
                  minLength: 1,
                  maxLength: 64,
                  description: 'Must match a valid source account name belonging to the payor',
                  examples: ['MyAccountName'],
                }),
                transmissionType: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('SAME_DAY_ACH'),
                      Type.Literal('WIRE'),
                      Type.Literal('ACH'),
                      Type.Literal('LOCAL'),
                      Type.Literal('SWIFT'),
                    ],
                    {
                      description:
                        'Optionally choose a specific transmission method for the payment',
                      examples: ['ACH'],
                    },
                  ),
                ),
              },
              {
                description: 'Instruction for creating a payment',
                examples: [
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
              },
            ),
            {
              description:
                'Create a new payout from a CSV source file and return a location header with a link to get the payout',
            },
          ),
        ),
        payorId: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
            deprecated: true,
          }),
        ),
        payoutFromPayorId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
          }),
        ),
        payoutToPayorId: Type.Optional(
          Type.String({
            format: 'uuid',
            description:
              'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', InstructPayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId/payments',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('ACCEPTED'),
            Type.Literal('REJECTED'),
            Type.Literal('WITHDRAWN'),
            Type.Literal('WITHDRAWABLE'),
          ]),
        ),
        remoteId: Type.Optional(Type.String()),
        payorPaymentId: Type.Optional(Type.String()),
        sourceAccountName: Type.Optional(Type.String()),
        transmissionType: Type.Optional(
          Type.Union([Type.Literal('ACH'), Type.Literal('SAME_DAY_ACH'), Type.Literal('WIRE')]),
        ),
        paymentMemo: Type.Optional(Type.String()),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SchedulePayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    tbValidator('param', Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts',
    tbValidator(
      'query',
      Type.Object({
        physicalAccountName: Type.Optional(Type.String()),
        physicalAccountId: Type.Optional(Type.String({ format: 'uuid' })),
        payorId: Type.Optional(Type.String({ format: 'uuid' })),
        fundingAccountId: Type.Optional(Type.String({ format: 'uuid' })),
        includeUserDeleted: Type.Optional(Type.String()),
        type: Type.Optional(SourceAccountTypeV3Schema),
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
        sort: Type.Optional(
          Type.String({
            pattern: '[fundingRef|name|balance]+[:desc|:asc]',
            default: 'fundingRef:asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts/:sourceAccountId',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', FundingRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', SetNotificationsRequest2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    tbValidator('param', Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', TransferRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )

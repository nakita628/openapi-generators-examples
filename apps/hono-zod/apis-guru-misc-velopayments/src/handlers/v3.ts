import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        payorId: z.uuid(),
        watchlistStatus: WatchlistStatusV3Schema.exactOptional(),
        disabled: z.stringbool().exactOptional(),
        onboardedStatus: OnboardedStatusV4Schema.exactOptional(),
        email: z
          .email()
          .meta({ examples: ['bob@example.com'] })
          .exactOptional(),
        displayName: z
          .string()
          .meta({ examples: ['Bob Smith'] })
          .exactOptional(),
        remoteId: z
          .string()
          .meta({ examples: ['remoteId123'] })
          .exactOptional(),
        payeeType: PayeeType2Schema.exactOptional(),
        payeeCountry: z
          .string()
          .meta({ examples: ['US'] })
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
        sort: z
          .string()
          .regex(/[a-zA-Z]+[:desc|:asc]/)
          .default('displayName:asc')
          .meta({ examples: ['displayName:asc'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees',
    sValidator('json', CreatePayeesRequestV3Schema),
    sValidator(
      'form',
      z.object({
        file: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(CreatePayeesCSVRequestV3Schema),
          )
          .meta({ description: 'CSV File of payee data' })
          .exactOptional(),
        payorId: z.uuid().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/payees/batch/:batchId', sValidator('param', z.object({ batchId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/payees/deltas',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        updatedSince: z.iso.datetime({ offset: true }),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(100)
          .meta({ examples: [100] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/payors/:payorId/invitationStatus',
    sValidator(
      'param',
      z.object({ payorId: z.uuid().meta({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        payeeId: z
          .uuid()
          .meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] })
          .exactOptional(),
        invitationStatus: InvitationStatusV4Schema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [1] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(25)
          .meta({ examples: [25] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/:payeeId',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('query', z.object({ sensitive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payees/:payeeId',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/invite',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', InvitePayeeRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', UpdatePayeeDetailsRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    sValidator(
      'param',
      z.object({ payeeId: z.uuid().meta({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }) }),
    ),
    sValidator('json', UpdateRemoteIdRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments',
    sValidator(
      'query',
      z.object({
        payeeId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        payorName: z.string().exactOptional(),
        remoteId: z.string().exactOptional(),
        status: z
          .enum([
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
          ])
          .exactOptional(),
        sourceAccountName: z.string().exactOptional(),
        sourceAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceCurrency: z.string().exactOptional(),
        paymentAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentCurrency: z.string().exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        paymentMemo: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments/:paymentId',
    sValidator('param', z.object({ paymentId: z.uuid() })),
    sValidator('query', z.object({ sensitive: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid(),
        payoutMemo: z.string().exactOptional(),
        status: z
          .enum([
            'ACCEPTED',
            'REJECTED',
            'SUBMITTED',
            'QUOTED',
            'INSTRUCTED',
            'COMPLETED',
            'INCOMPLETE',
            'CONFIRMED',
            'WITHDRAWN',
          ])
          .exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts/:payoutId',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        remoteId: z.string().exactOptional(),
        status: z
          .enum([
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
          ])
          .exactOptional(),
        sourceAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sourceAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountFrom: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        paymentAmountTo: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        submittedDateFrom: z.iso.date().exactOptional(),
        submittedDateTo: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z.string().exactOptional(),
        sensitive: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/transactions',
    sValidator(
      'query',
      z.object({
        payorId: z.uuid().exactOptional(),
        startDate: z.iso.date().exactOptional(),
        endDate: z.iso.date().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts',
    sValidator('json', CreatePayoutRequestV3Schema),
    sValidator(
      'form',
      z.object({
        file: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z
                .object({
                  amount: z.coerce
                    .bigint()
                    .pipe(z.int64().min(1n))
                    .meta({
                      description:
                        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                      examples: [1299],
                    }),
                  currency: z
                    .string()
                    .regex(/^[A-Z]{3}$/)
                    .length(3)
                    .meta({
                      description:
                        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                      examples: ['USD'],
                    }),
                  paymentMemo: z
                    .string()
                    .min(0)
                    .max(40)
                    .meta({
                      description:
                        '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                      examples: ['my memo'],
                    })
                    .exactOptional(),
                  paymentMetadata: z
                    .string()
                    .min(0)
                    .max(512)
                    .meta({
                      description:
                        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                      examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                    })
                    .exactOptional(),
                  payorPaymentId: z
                    .string()
                    .min(0)
                    .max(40)
                    .meta({
                      description:
                        'A reference identifier for the payor for the given payee payment',
                      examples: ['123211321ABSD'],
                    })
                    .exactOptional(),
                  remoteId: z
                    .string()
                    .min(1)
                    .max(100)
                    .meta({
                      description: 'Your identifier for the payee',
                      examples: ['remoteId1234'],
                    }),
                  remoteSystemId: z
                    .string()
                    .min(1)
                    .max(100)
                    .meta({
                      description:
                        '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                    })
                    .exactOptional(),
                  sourceAccountName: z
                    .string()
                    .min(1)
                    .max(64)
                    .meta({
                      description: 'Must match a valid source account name belonging to the payor',
                      examples: ['MyAccountName'],
                    }),
                  transmissionType: z
                    .enum(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT'])
                    .meta({
                      description:
                        'Optionally choose a specific transmission method for the payment',
                      examples: ['ACH'],
                    })
                    .exactOptional(),
                })
                .meta({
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
                }),
            ),
          )
          .meta({
            description:
              'Create a new payout from a CSV source file and return a location header with a link to get the payout',
          })
          .exactOptional(),
        payorId: z
          .uuid()
          .meta({
            description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
            deprecated: true,
          })
          .exactOptional(),
        payoutFromPayorId: z
          .uuid()
          .meta({
            description:
              'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
          })
          .exactOptional(),
        payoutToPayorId: z
          .uuid()
          .meta({
            description:
              'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/payouts/:payoutId', sValidator('param', z.object({ payoutId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/payouts/:payoutId',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    sValidator('json', InstructPayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/payouts/:payoutId', sValidator('param', z.object({ payoutId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v3/payouts/:payoutId/payments',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE']).exactOptional(),
        remoteId: z.string().exactOptional(),
        payorPaymentId: z.string().exactOptional(),
        sourceAccountName: z.string().exactOptional(),
        transmissionType: z.enum(['ACH', 'SAME_DAY_ACH', 'WIRE']).exactOptional(),
        paymentMemo: z.string().exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    sValidator('json', SchedulePayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    sValidator('param', z.object({ payoutId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts',
    sValidator(
      'query',
      z.object({
        physicalAccountName: z.string().exactOptional(),
        physicalAccountId: z.uuid().exactOptional(),
        payorId: z.uuid().exactOptional(),
        fundingAccountId: z.uuid().exactOptional(),
        includeUserDeleted: z.string().exactOptional(),
        type: SourceAccountTypeV3Schema.exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(25)
          .exactOptional(),
        sort: z
          .string()
          .regex(/[fundingRef|name|balance]+[:desc|:asc]/)
          .default('fundingRef:asc')
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', FundingRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', SetNotificationsRequest2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    sValidator('param', z.object({ sourceAccountId: z.uuid() })),
    sValidator('json', TransferRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )

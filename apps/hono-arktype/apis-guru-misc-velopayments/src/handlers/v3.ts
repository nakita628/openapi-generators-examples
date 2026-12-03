import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        payorId: 'string.uuid',
        'watchlistStatus?': WatchlistStatusV3Schema,
        'disabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'onboardedStatus?': OnboardedStatusV4Schema,
        'email?': 'string.email',
        'displayName?': 'string',
        'remoteId?': 'string',
        'payeeType?': PayeeType2Schema,
        'payeeCountry?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees',
    sValidator('json', CreatePayeesRequestV3Schema),
    sValidator(
      'form',
      type({
        'file?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(CreatePayeesCSVRequestV3Schema).array(),
          )
          .describe('CSV File of payee data'),
        'payorId?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/batch/:batchId',
    sValidator('param', type({ batchId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/deltas',
    sValidator(
      'query',
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/payors/:payorId/invitationStatus',
    sValidator('param', type({ payorId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'payeeId?': 'string.uuid',
        'invitationStatus?': InvitationStatusV4Schema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/:payeeId',
    sValidator('param', type({ payeeId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v3/payees/:payeeId', sValidator('param', type({ payeeId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/payees/:payeeId/invite',
    sValidator('param', type({ payeeId: 'string.uuid' })),
    sValidator('json', InvitePayeeRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    sValidator('param', type({ payeeId: 'string.uuid' })),
    sValidator('json', UpdatePayeeDetailsRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    sValidator('param', type({ payeeId: 'string.uuid' })),
    sValidator('json', UpdateRemoteIdRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments',
    sValidator(
      'query',
      type({
        'payeeId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'payorName?': 'string',
        'remoteId?': 'string',
        'status?':
          "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
        'sourceAccountName?': 'string',
        'sourceAmountFrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sourceAmountTo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sourceCurrency?': 'string',
        'paymentAmountFrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'paymentAmountTo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'paymentCurrency?': 'string',
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'paymentMemo?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': 'string',
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments/:paymentId',
    sValidator('param', type({ paymentId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts',
    sValidator(
      'query',
      type({
        payorId: 'string.uuid',
        'payoutMemo?': 'string',
        'status?':
          "'ACCEPTED' | 'REJECTED' | 'SUBMITTED' | 'QUOTED' | 'INSTRUCTED' | 'COMPLETED' | 'INCOMPLETE' | 'CONFIRMED' | 'WITHDRAWN'",
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts/:payoutId',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'remoteId?': 'string',
        'status?':
          "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
        'sourceAmountFrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sourceAmountTo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'paymentAmountFrom?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'paymentAmountTo?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': 'string',
        'sensitive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/transactions',
    sValidator(
      'query',
      type({
        'payorId?': 'string.uuid',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts',
    sValidator('json', CreatePayoutRequestV3Schema),
    sValidator(
      'form',
      type({
        'file?': type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                amount: type('string')
                  .pipe((data, ctx) =>
                    /^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer'),
                  )
                  .narrow(
                    (data, ctx) =>
                      (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                      ctx.mustBe('an int64'),
                  )
                  .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
                  .describe(
                    '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                  ),
                currency: type('string')
                  .and(/^[A-Z]{3}$/)
                  .narrow(
                    (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
                  )
                  .describe(
                    'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                  ),
                'paymentMemo?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
                  )
                  .describe(
                    '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                  ),
                'paymentMetadata?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
                  )
                  .describe(
                    '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                  ),
                'payorPaymentId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'),
                  )
                  .describe('A reference identifier for the payor for the given payee payment'),
                remoteId: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe('Your identifier for the payee'),
                'remoteSystemId?': type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'),
                  )
                  .describe(
                    '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                  ),
                sourceAccountName: type('string')
                  .narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  )
                  .narrow(
                    (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
                  )
                  .describe('Must match a valid source account name belonging to the payor'),
                'transmissionType?': type(
                  "'SAME_DAY_ACH' | 'WIRE' | 'ACH' | 'LOCAL' | 'SWIFT'",
                ).describe('Optionally choose a specific transmission method for the payment'),
              }).describe('Instruction for creating a payment'),
            ).array(),
          )
          .describe(
            'Create a new payout from a CSV source file and return a location header with a link to get the payout',
          ),
        'payorId?': type('string.uuid').describe(
          'Deprecated in v2.16. Any value supplied here will be ignored.',
        ),
        'payoutFromPayorId?': type('string.uuid').describe(
          'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        ),
        'payoutToPayorId?': type('string.uuid').describe(
          'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v3/payouts/:payoutId', sValidator('param', type({ payoutId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v3/payouts/:payoutId',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    sValidator('json', InstructPayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId/payments',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'status?': "'ACCEPTED' | 'REJECTED' | 'WITHDRAWN' | 'WITHDRAWABLE'",
        'remoteId?': 'string',
        'payorPaymentId?': 'string',
        'sourceAccountName?': 'string',
        'transmissionType?': "'ACH' | 'SAME_DAY_ACH' | 'WIRE'",
        'paymentMemo?': 'string',
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    sValidator('json', SchedulePayoutRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    sValidator('param', type({ payoutId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts',
    sValidator(
      'query',
      type({
        'physicalAccountName?': 'string',
        'physicalAccountId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'fundingAccountId?': 'string.uuid',
        'includeUserDeleted?': 'string',
        'type?': SourceAccountTypeV3Schema,
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'sort?': type('string').and(/[fundingRef|name|balance]+[:desc|:asc]/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', FundingRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', SetNotificationsRequest2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    sValidator('param', type({ sourceAccountId: 'string.uuid' })),
    sValidator('json', TransferRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )

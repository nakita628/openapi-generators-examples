import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChallengeV3Schema,
  CompanyV3Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesRequestV3Schema,
  CreatePayoutRequestV3Schema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPayoutsResponseV3Schema,
  IndividualV3Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV3Schema,
  ListSourceAccountResponseV3Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeResponseV3Schema,
  PagedPaymentsResponseV3Schema,
  PayeeAddressV3Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDetailResponseV3Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentResponseV3Schema,
  PayoutSummaryResponseV3Schema,
  QueryBatchResponseV3Schema,
  QuoteResponseV3Schema,
  SourceAccountResponseV3Schema,
  SourceAccountTypeV3Schema,
  WatchlistStatusV3Schema,
} from '../components'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3Payees: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'watchlistStatus?': WatchlistStatusV3Schema,
        'disabled?': 'boolean',
        'onboardedStatus?': OnboardedStatusV4Schema,
        'email?': 'string.email',
        'displayName?': 'string',
        'remoteId?': 'string',
        'payeeType?': PayeeType2Schema,
        'payeeCountry?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
      }),
    )
    .output(PagedPayeeResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payees: t.procedure
    .input(CreatePayeesRequestV3Schema)
    .output(CreatePayeesCSVResponseV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesBatchBatchId: t.procedure
    .input(type({ batchId: 'string.uuid' }))
    .output(QueryBatchResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesDeltas: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PayeeDeltaResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayorsPayorIdInvitationStatus: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'payeeId?': 'string.uuid',
        'invitationStatus?': InvitationStatusV4Schema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedPayeeInvitationStatusResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PayeesPayeeId: t.procedure
    .input(type({ payeeId: 'string.uuid', 'sensitive?': 'boolean' }))
    .output(PayeeDetailResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayeesPayeeId: t.procedure.input(type({ payeeId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV3PayeesPayeeIdInvite: t.procedure
    .input(type({ payeeId: 'string.uuid', payorId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      type({
        payeeId: 'string.uuid',
        'address?': PayeeAddressV3Schema,
        'challenge?': ChallengeV3Schema,
        'company?': CompanyV3Schema,
        'email?': 'string.email | null',
        'individual?': IndividualV3Schema,
        'language?': type('string').describe(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        'payeeType?': PayeeTypeEnumSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayeesPayeeIdRemoteIdUpdate: t.procedure
    .input(
      type({
        payeeId: 'string.uuid',
        payorId: 'string.uuid',
        remoteId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayments: t.procedure
    .input(
      type({
        'payeeId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'payorName?': 'string',
        'remoteId?': 'string',
        'status?':
          "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
        'sourceAccountName?': 'string',
        'sourceAmountFrom?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sourceAmountTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sourceCurrency?': 'string',
        'paymentAmountFrom?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'paymentAmountTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'paymentCurrency?': 'string',
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'paymentMemo?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'sensitive?': 'boolean',
      }),
    )
    .output(ListPaymentsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPaymentsPaymentId: t.procedure
    .input(type({ paymentId: 'string.uuid', 'sensitive?': 'boolean' }))
    .output(PaymentResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayouts: t.procedure
    .input(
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
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(GetPayoutsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditPayoutsPayoutId: t.procedure
    .input(
      type({
        payoutId: 'string.uuid',
        'remoteId?': 'string',
        'status?':
          "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
        'sourceAmountFrom?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sourceAmountTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'paymentAmountFrom?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'paymentAmountTo?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'sensitive?': 'boolean',
      }),
    )
    .output(GetPaymentsForPayoutResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3PaymentauditTransactions: t.procedure
    .input(
      type({
        'payorId?': 'string.uuid',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3Payouts: t.procedure.input(CreatePayoutRequestV3Schema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3PayoutsPayoutId: t.procedure
    .input(type({ payoutId: 'string.uuid' }))
    .output(PayoutSummaryResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutId: t.procedure
    .input(
      type({
        payoutId: 'string.uuid',
        'fxRateDegredationThresholdPercentage?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38)
          .describe('Halt instruction if the FX rates have become worse since the last quote'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutId: t.procedure.input(type({ payoutId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV3PayoutsPayoutIdPayments: t.procedure
    .input(
      type({
        payoutId: 'string.uuid',
        'status?': "'ACCEPTED' | 'REJECTED' | 'WITHDRAWN' | 'WITHDRAWABLE'",
        'remoteId?': 'string',
        'payorPaymentId?': 'string',
        'sourceAccountName?': 'string',
        'transmissionType?': "'ACH' | 'SAME_DAY_ACH' | 'WIRE'",
        'paymentMemo?': 'string',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedPaymentsResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdQuote: t.procedure
    .input(type({ payoutId: 'string.uuid' }))
    .output(QuoteResponseV3Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3PayoutsPayoutIdSchedule: t.procedure
    .input(
      type({
        payoutId: 'string.uuid',
        notificationsEnabled: type('boolean').describe(
          'Flag to indicate whether to receive notifications when scheduled payout is processed',
        ),
        scheduledFor: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('UTC timestamp for instructing the payout. Format is ISO-8601.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3PayoutsPayoutIdSchedule: t.procedure
    .input(type({ payoutId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccounts: t.procedure
    .input(
      type({
        'physicalAccountName?': 'string',
        'physicalAccountId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'fundingAccountId?': 'string.uuid',
        'includeUserDeleted?': 'string',
        'type?': SourceAccountTypeV3Schema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': type('string').and(/[fundingRef|name|balance]+[:desc|:asc]/),
      }),
    )
    .output(ListSourceAccountResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV3SourceAccountsSourceAccountId: t.procedure
    .input(type({ sourceAccountId: 'string.uuid' }))
    .output(SourceAccountResponseV3Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV3SourceAccountsSourceAccountId: t.procedure
    .input(type({ sourceAccountId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdFundingRequest: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to fund in minor units'),
        fundingAccountId: type('string.uuid').describe('The funding account id'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdNotifications: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        minimumBalance: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to set as minimum balance for notifications in minor units'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV3SourceAccountsSourceAccountIdTransfers: t.procedure
    .input(
      type({
        sourceAccountId: 'string.uuid',
        amount: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 9999999999n || ctx.mustBe('at most 9999999999'))
          .describe('Amount to transfer, in minor units'),
        currency: type('string')
          .and(/^[A-Z]{3}$/)
          .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
          .describe(
            'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
          ),
        toSourceAccountId: type('string.uuid').describe(
          "The 'to' source account id, which will be credited",
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

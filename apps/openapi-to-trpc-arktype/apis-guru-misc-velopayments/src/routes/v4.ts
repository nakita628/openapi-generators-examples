import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ChallengeV4Schema,
  CompanyV4Schema,
  CreatePayeesCSVResponseV4Schema,
  CreatePayeesRequestV4Schema,
  GetFundingsResponseSchema,
  GetPaymentsForPayoutResponseV4Schema,
  GetPayoutStatisticsSchema,
  GetPayoutsResponseSchema,
  IndividualV4Schema,
  InvitationStatusV4Schema,
  ListPaymentsResponseV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV4Schema,
  PagedPayeeResponseV4Schema,
  PayeeAddressV4Schema,
  PayeeDeltaResponseV4Schema,
  PayeeDetailResponseV4Schema,
  PayeeType2Schema,
  PayeeTypeEnumSchema,
  PaymentDeltaResponseSchema,
  PaymentResponseV4Schema,
  QueryBatchResponseV4Schema,
  WatchlistStatusV3Schema,
} from '../components'

const t = initTRPC.create()

export const v4Router = t.router({
  getV4Payees: t.procedure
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
        'ofacStatus?': OfacStatusV4Schema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sort?': type('string').and(/[a-zA-Z]+[:desc|:asc]/),
      }),
    )
    .output(PagedPayeeResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4Payees: t.procedure
    .input(CreatePayeesRequestV4Schema)
    .output(CreatePayeesCSVResponseV4Schema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesBatchBatchId: t.procedure
    .input(type({ batchId: 'string.uuid' }))
    .output(QueryBatchResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesDeltas: t.procedure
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
    .output(PayeeDeltaResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayorsPayorIdInvitationStatus: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'payeeId?': 'string.uuid',
        'invitationStatus?': InvitationStatusV4Schema,
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(PagedPayeeInvitationStatusResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PayeesPayeeId: t.procedure
    .input(type({ payeeId: 'string.uuid', 'sensitive?': 'boolean' }))
    .output(PayeeDetailResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV4PayeesPayeeId: t.procedure.input(type({ payeeId: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV4PayeesPayeeIdInvite: t.procedure
    .input(type({ payeeId: 'string.uuid', payorId: 'string.uuid' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PayeesPayeeIdPayeeDetailsUpdate: t.procedure
    .input(
      type({
        payeeId: 'string.uuid',
        'address?': PayeeAddressV4Schema,
        'challenge?': ChallengeV4Schema,
        'company?': CompanyV4Schema,
        'contactSmsNumber?': type('string')
          .and(/^\+[1-9]\d{1,14}$/)
          .describe(
            'The phone number of a device that the payee wishes to receive sms messages on\n',
          ),
        'email?': 'string.email | null',
        'individual?': IndividualV4Schema,
        'language?': type('string').describe(
          'An IETF BCP 47 language code which has been configured for use within this Velo environment.<BR>\nSee the /v1/supportedLanguages endpoint to list the available codes for an environment.\n',
        ),
        'payeeType?': PayeeTypeEnumSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV4PayeesPayeeIdRemoteIdUpdate: t.procedure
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
  getV4PaymentauditFundings: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        'sourceAccountName?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(GetFundingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayments: t.procedure
    .input(
      type({
        'payeeId?': 'string.uuid',
        'payorId?': 'string.uuid',
        'payorName?': 'string',
        'remoteId?': 'string',
        'remoteSystemId?': 'string',
        'status?':
          "'ACCEPTED' | 'AWAITING_FUNDS' | 'FUNDED' | 'UNFUNDED' | 'BANK_PAYMENT_REQUESTED' | 'REJECTED' | 'ACCEPTED_BY_RAILS' | 'CONFIRMED' | 'FAILED' | 'RETURNED' | 'WITHDRAWN'",
        'transmissionType?': "'ACH' | 'SAME_DAY_ACH' | 'WIRE' | 'LOCAL' | 'GACHO'",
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
        'railsId?': 'string',
        'scheduledForDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduledForDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduleStatus?': "'ANY' | 'SCHEDULED' | 'EXECUTED' | 'FAILED'",
        'postInstructFxStatus?':
          "'ANY' | 'INITIATED' | 'CANCELLED' | 'EXECUTED' | 'COMPLETED' | 'RETURNED' | 'RESUBMITTED' | 'REFUNDED'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'sensitive?': 'boolean',
      }),
    )
    .output(ListPaymentsResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPaymentsPaymentId: t.procedure
    .input(type({ paymentId: 'string.uuid', 'sensitive?': 'boolean' }))
    .output(PaymentResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutStatistics: t.procedure
    .input(type({ 'payorId?': 'string.uuid' }))
    .output(GetPayoutStatisticsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayouts: t.procedure
    .input(
      type({
        'payorId?': 'string.uuid',
        'payoutMemo?': 'string',
        'status?':
          "'ACCEPTED' | 'REJECTED' | 'SUBMITTED' | 'QUOTED' | 'INSTRUCTED' | 'COMPLETED' | 'INCOMPLETE' | 'CONFIRMED' | 'WITHDRAWN'",
        'submittedDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'submittedDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'fromPayorName?': 'string',
        'scheduledForDateFrom?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduledForDateTo?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'scheduleStatus?': "'ANY' | 'SCHEDULED' | 'EXECUTED' | 'FAILED'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
      }),
    )
    .output(GetPayoutsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditPayoutsPayoutId: t.procedure
    .input(
      type({
        payoutId: 'string.uuid',
        'remoteId?': 'string',
        'remoteSystemId?': 'string',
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
        'transmissionType?': "'ACH' | 'SAME_DAY_ACH' | 'WIRE' | 'LOCAL' | 'GACHO'",
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        'sort?': 'string',
        'sensitive?': 'boolean',
      }),
    )
    .output(GetPaymentsForPayoutResponseV4Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentauditTransactions: t.procedure
    .input(
      type({
        'payorId?': 'string.uuid',
        'startDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'endDate?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'include?': "'payorOnly' | 'payorAndDescendants'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV4PaymentsDeltas: t.procedure
    .input(
      type({
        payorId: 'string.uuid',
        updatedSince: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'pageSize?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
      }),
    )
    .output(PaymentDeltaResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

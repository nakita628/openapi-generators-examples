import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AccountV2Schema,
  ActivitySchema,
  AddressSchema,
  BatchItemInternationalTransferSchema,
  BusinessServiceSchema,
  FxRateSchema,
  LimitSchema,
  NewBatchItemResponseSchema,
  NewPayeesBatchSchema,
  PaymentRequestPaymentSchema,
  PaymentRequestReportSchema,
  PaymentRequestsSentSchema,
  PublicPaymentRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v2Router = t.router({
  getV2Accounts: t.procedure
    .output(type({ 'activities?': type(AccountV2Schema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2AccountsIcan: t.procedure
    .input(
      type({
        ican: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
      }),
    )
    .output(AccountV2Schema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcan: t.procedure
    .input(
      type({
        ican: type('string').describe('The unique id for the account'),
        'accountName?': type('string').describe('This is the name the account will be updated to.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV2AccountsIcanInternationaldetails: t.procedure
    .input(
      type({
        ican: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Activities: t.procedure
    .output(type({ 'activities?': type(ActivitySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodePayments: t.procedure
    .input(
      type({
        paymentRequestCode: type('string').describe(
          'The unique 8-character code identifying the payment request.',
        ),
      }),
    )
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsPaymentRequestCodeReports: t.procedure
    .input(
      type({
        paymentRequestCode: type('string').describe(
          'The unique 8-character code identifying the payment request.',
        ),
      }),
    )
    .output(PaymentRequestReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentrequestsSent: t.procedure.output(PaymentRequestsSentSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2PaymentrequestsPaymentRequestCodePublic: t.procedure
    .input(
      type({
        paymentRequestCode: type('string').describe(
          'The unique 8-character code identifying the payment request.',
        ),
      }),
    )
    .output(PublicPaymentRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2FxRate: t.procedure
    .input(
      type({
        sellCurrency: type('string').describe('The currency the money is currently in'),
        buyCurrency: type('string').describe('The currency the money is being converted to'),
      }),
    )
    .output(FxRateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Limits: t.procedure.output(LimitSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2WebhooksWebhookIdEventsEventTest: t.procedure
    .input(
      type({
        webhookId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the webhook to test'),
        event: type(
          "'LODGEMENT_RECEIVED' | 'PAYMENT_RECEIVED' | 'PAYMENT_REQUEST_PAYMENT_RECEIVED' | 'ACCOUNT_CREATED' | 'CARD_CREATED' | 'CARD_AUTHORISATION' | 'CARD_SETTLEMENT' | 'PAYMENT_REQUEST_PAYMENT_AUTHORISED' | 'PIS_LODGEMENT_RECEIVED'",
        ).describe(
          'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Webhooks: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV2BatchesBatchUuidNewpayees: t.procedure
    .input(type({ batchUuid: type('string').describe('The UUID for the batch') }))
    .output(NewPayeesBatchSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2PaymentsPaymentUuid: t.procedure
    .input(type({ paymentUuid: type('string').describe('The unique id for the transaction.') }))
    .output(PaymentRequestPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        'offset?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
        'limit?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
      }),
    )
    .output(
      type({
        'total?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('total number of batches returned'),
        'items?': type(BatchItemInternationalTransferSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV2BatchesBatchUuidInternationaltransfers: t.procedure
    .input(
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        'icanFrom?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The Fire account ID for the fire.com account the funds are taken from.'),
        'payeeId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ID of the existing payee'),
        'amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
          ),
        'myRef?': type('string').describe(
          'The reference on the transaction for your records - not shown to the beneficiary.',
        ),
        'yourRef?': type('string').describe(
          'The reference on the transaction - displayed on the beneficiary bank statement.',
        ),
        'paymentReason?': type('string').describe(
          'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
        ),
      }),
    )
    .output(NewBatchItemResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV2BatchesBatchUuidInternationaltransfersItemUuid: t.procedure
    .input(
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2UsersUserIdAddress: t.procedure
    .input(
      type({
        userId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Lists a specific User'),
      }),
    )
    .output(AddressSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV2Services: t.procedure.output(type(BusinessServiceSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putV2PaymentrequestsPaymentRequestCodeStatus: t.procedure
    .input(
      type({
        paymentRequestCode: type('string').describe('The code of the payment request to update'),
        'status?': type('string').describe('The status to update the payment request to'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

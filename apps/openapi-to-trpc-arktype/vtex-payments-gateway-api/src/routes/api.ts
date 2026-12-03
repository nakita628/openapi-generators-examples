import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  Antifraud1Schema,
  ConfigurationSchema,
  ConnectorSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  InstallmentOptionsSchema,
  IssuerSchema,
  PaymentDetailsResponseSchema,
  PaymentSystemSchema,
  PaymentSystemsResponseSchema,
  SalesChannelSchema,
  SettleResponseSchema,
  StartTransactionResponseSchema,
  TransactionDetailsResponseSchema,
  TransactionSettlementDetailsSchema,
  ValidRequestSchema,
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  postApiPubTransactionsTransactionIdPayments: t.procedure
    .input(
      type({
        orderId: 'string',
        transactionId: 'string',
        body: type(_2SendPaymentsPublicRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtAffiliations: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtAffiliations: t.procedure.input(InsertAffiliationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPvtAffiliationsAffiliationId: t.procedure
    .input(type({ affiliationId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPvtAffiliationsAffiliationId: t.procedure
    .input(
      type({
        affiliationId: 'string',
        configuration: type(ConfigurationSchema).array().describe(''),
        id: 'string',
        implementation: 'string',
        isConfigured: 'boolean',
        isdelivered: 'boolean',
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtInstallments: t.procedure
    .input(
      type({
        'request.value': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'request.salesChannel?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'request.paymentDetails[0].id?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'request.paymentDetails[0].value?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        'request.paymentDetails[0].bin?':
          'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(ValidRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtMerchantsPaymentSystems: t.procedure
    .output(type(PaymentSystemsResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtRules: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtRules: t.procedure.input(InsertRuleRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiPvtRulesRuleId: t.procedure.input(type({ ruleId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiPvtRulesRuleId: t.procedure
    .input(
      type({
        ruleId: 'string',
        antifraud: Antifraud1Schema,
        beginDate: 'string',
        condition: 'string | null',
        connector: ConnectorSchema,
        country: 'string | null',
        dateIntervals: 'string | null',
        enabled: 'boolean',
        endDate: 'string',
        id: 'string',
        installmentOptions: InstallmentOptionsSchema,
        isDefault: 'string | null',
        isSelfAuthorized: 'string | null',
        issuer: IssuerSchema,
        multiMerchantList: 'string | null',
        name: 'string',
        paymentSystem: PaymentSystemSchema,
        salesChannels: type(SalesChannelSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPvtRulesRuleId: t.procedure.input(type({ ruleId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postApiPvtTransactions: t.procedure
    .input(_1CreateanewtransactionRequestSchema)
    .output(StartTransactionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionId: t.procedure
    .input(type({ transactionId: 'string' }))
    .output(TransactionDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAdditionalData: t.procedure
    .input(
      type({
        transactionId: 'string',
        'name?': type('string').describe('Type of data that will be added to the transaction.'),
        'value?': type('string').describe('Data to be added to the transaction.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdAuthorizationRequest: t.procedure
    .input(
      type({ transactionId: 'string', prepareForRecurrency: 'boolean', softDescriptor: 'string' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdCancellationRequest: t.procedure
    .input(
      type({
        transactionId: 'string',
        'minicart?': type({
          'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'items?': 'unknown[]',
          'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }).describe(
          'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
        ),
        value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Value of the purchase.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdPayments: t.procedure
    .input(
      type({
        transactionId: 'string',
        body: type(_2SendPaymentsWithSavedCreditCardRequestSchema).array().describe(''),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdPaymentsPaymentId: t.procedure
    .input(type({ transactionId: 'string', paymentId: 'string' }))
    .output(PaymentDetailsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdRefundingRequest: t.procedure
    .input(
      type({
        transactionId: 'string',
        'minicart?': type({
          'freight?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
          'items?': 'unknown[]',
          'tax?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        }).describe(
          'This field is filled with the content of the cart of the transaction, which can be obtained using [Get Orders](https://developers.vtex.com/vtex-rest-api/reference/orders#getorder) or [Transaction Details](https://developers.vtex.com/vtex-rest-api/reference/transaction-process#transactiondetails) endpoints. It should only be included for transactions with split payment.',
        ),
        value: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'Value of the purchase.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPvtTransactionsTransactionIdSettlementRequest: t.procedure
    .input(
      type({
        transactionId: 'string',
        value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(SettleResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPvtTransactionsTransactionIdSettlements: t.procedure
    .input(type({ transactionId: 'string' }))
    .output(TransactionSettlementDetailsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})

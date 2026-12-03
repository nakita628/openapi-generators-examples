import { Elysia, t } from 'elysia'
import {
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
  _3SendAdditionalDataRequestSchema,
  _4DoauthorizationRequestSchema,
  ActionSchema,
  AntifraudSchema,
  Antifraud1Schema,
  CancelthetransactionRequestSchema,
  ConfigurationSchema,
  ConnectorSchema,
  ErrorSchema,
  FieldsSchema,
  Fields3Schema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  InstallmentOptionsSchema,
  InvalidRequestValueSchema,
  IssuerSchema,
  Payment1Schema,
  PaymentSystemSchema,
  RefundthetransactionRequestSchema,
  RequestSchema,
  RuleByIdRequestSchema,
  SalesChannelSchema,
  SettleResponseSchema,
  SettlethetransactionRequestSchema,
  TransactionSchema,
  TransactionSettlementDetailsSchema,
  UpdateAffiliationRequestSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    _1CreateanewtransactionRequest: _1CreateanewtransactionRequestSchema,
    _2SendPaymentsPublicRequest: _2SendPaymentsPublicRequestSchema,
    _2SendPaymentsWithSavedCreditCardRequest: _2SendPaymentsWithSavedCreditCardRequestSchema,
    _3SendAdditionalDataRequest: _3SendAdditionalDataRequestSchema,
    _4DoauthorizationRequest: _4DoauthorizationRequestSchema,
    Action: ActionSchema,
    Antifraud: AntifraudSchema,
    Antifraud1: Antifraud1Schema,
    CancelthetransactionRequest: CancelthetransactionRequestSchema,
    Configuration: ConfigurationSchema,
    Connector: ConnectorSchema,
    Error: ErrorSchema,
    Fields: FieldsSchema,
    Fields3: Fields3Schema,
    InsertAffiliationRequest: InsertAffiliationRequestSchema,
    InsertRuleRequest: InsertRuleRequestSchema,
    InstallmentOptions: InstallmentOptionsSchema,
    InvalidRequestValue: InvalidRequestValueSchema,
    Issuer: IssuerSchema,
    Payment1: Payment1Schema,
    PaymentSystem: PaymentSystemSchema,
    RefundthetransactionRequest: RefundthetransactionRequestSchema,
    Request: RequestSchema,
    RuleByIdRequest: RuleByIdRequestSchema,
    SalesChannel: SalesChannelSchema,
    SettleResponse: SettleResponseSchema,
    SettlethetransactionRequest: SettlethetransactionRequestSchema,
    Transaction: TransactionSchema,
    TransactionSettlementDetails: TransactionSettlementDetailsSchema,
    UpdateAffiliationRequest: UpdateAffiliationRequestSchema,
  })
  .post('/api/pub/transactions/:transactionId/payments', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel._2SendPaymentsPublicParams,
    query: ApiModel._2SendPaymentsPublicQuery,
    headers: ApiModel._2SendPaymentsPublicHeaders,
    body: ApiModel._2SendPaymentsPublicBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: '2.1 Send Payments Information Public',
      description:
        'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card. ',
      operationId: '2.SendPaymentsPublic',
    },
  })
  .get('/api/pvt/affiliations', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.AffiliationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Affiliations',
      description: 'Returns all affiliations that your provider can handle.',
      operationId: 'Affiliations',
    },
  })
  .post('/api/pvt/affiliations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InsertAffiliationHeaders,
    body: 'InsertAffiliationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Insert Affiliation',
      description: 'Creates a new affiliation and returns a successful response.',
      operationId: 'InsertAffiliation',
    },
  })
  .get('/api/pvt/affiliations/:affiliationId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.AffiliationByIdParams,
    headers: ApiModel.AffiliationByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Affiliation By Id',
      description:
        'Returns associated data for the specified affiliation Id, like name and implementation, for example.',
      operationId: 'AffiliationById',
    },
  })
  .put('/api/pvt/affiliations/:affiliationId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.UpdateAffiliationParams,
    headers: ApiModel.UpdateAffiliationHeaders,
    body: 'UpdateAffiliationRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Update Affiliation',
      description: 'Returns all affiliations.',
      operationId: 'UpdateAffiliation',
    },
  })
  .get('/api/pvt/installments', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ApiModel.InstallmentsoptionsQuery,
    headers: ApiModel.InstallmentsoptionsHeaders,
    response: { 200: t.Void(), 400: 'InvalidRequestValue' },
    detail: {
      tags: ['Installments'],
      summary: 'Installments options',
      description: 'Returns the best installment options according to the informed params.',
      operationId: 'Installmentsoptions',
    },
  })
  .get('/api/pvt/merchants/payment-systems', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.AvailablePaymentMethodsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Available Payment Methods',
      description:
        'Returns enabled payment methods, like visa, master, bankissueinvoice that are shown for the final user and enabled to receive payment.',
      operationId: 'AvailablePaymentMethods',
    },
  })
  .get('/api/pvt/rules', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.RulesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Rules',
      description: 'Returns all rules conditions your provider can handle.',
      operationId: 'Rules',
    },
  })
  .post('/api/pvt/rules', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel.InsertRuleHeaders,
    body: 'InsertRuleRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Insert Rule',
      description: 'Creates a new rule and returns a successful response.',
      operationId: 'InsertRule',
    },
  })
  .get('/api/pvt/rules/:ruleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RuleByIdParams,
    headers: ApiModel.RuleByIdHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Rule By Id',
      description: 'Returns rule by specified RuleId.',
      operationId: 'RuleById',
    },
  })
  .put('/api/pvt/rules/:ruleId', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PutRuleByIdParams,
    headers: ApiModel.PutRuleByIdHeaders,
    body: 'RuleByIdRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Rule By Id',
      description: 'Update Rule.',
      operationId: 'PutRuleById',
    },
  })
  .delete('/api/pvt/rules/:ruleId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.RuleParams,
    headers: ApiModel.RuleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Configuration'],
      summary: 'Delete Rule',
      description: 'Deletes rules by specified Id.',
      operationId: 'Rule',
    },
  })
  .post('/api/pvt/transactions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ApiModel._1CreateanewtransactionHeaders,
    body: '_1CreateanewtransactionRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: '1. Starts a new transaction',
      description: 'This request is the first step to create a new transaction.',
      operationId: '1.Createanewtransaction',
    },
  })
  .get('/api/pvt/transactions/:transactionId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TransactionDetailsParams,
    headers: ApiModel.TransactionDetailsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: 'Transaction Details',
      description:
        'Returns associated data for the specified transaction id, like value and status, for exemple.',
      operationId: 'TransactionDetails',
    },
  })
  .post('/api/pvt/transactions/:transactionId/additional-data', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel._3SendAdditionalDataParams,
    headers: ApiModel._3SendAdditionalDataHeaders,
    body: ApiModel._3SendAdditionalDataBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: '3. Send Additional Data',
      description:
        'The third step to create a new transaction. It will send the additional related data to the transaction, like billig and shipping adress.',
      operationId: '3.SendAdditionalData',
    },
  })
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel._4DoauthorizationParams,
      headers: ApiModel._4DoauthorizationHeaders,
      body: '_4DoauthorizationRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction Process'],
        summary: 'Do authorization',
        description:
          'The fouth and last step to create a new transaction. It will authorized the new transction creation acorrdint to the data previously informed in the latests requests.',
        operationId: '4.Doauthorization',
      },
    },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.CancelthetransactionParams,
      headers: ApiModel.CancelthetransactionHeaders,
      body: 'CancelthetransactionRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction Flow'],
        summary: 'Cancel the transaction',
        description: "Cancel's transaction that was previously approved, but not settled.",
        operationId: 'Cancelthetransaction',
      },
    },
  )
  .post('/api/pvt/transactions/:transactionId/payments', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: ApiModel._2SendPaymentsWithSavedCreditCardParams,
    headers: ApiModel._2SendPaymentsWithSavedCreditCardHeaders,
    body: ApiModel._2SendPaymentsWithSavedCreditCardBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: '2.2 Send Payments With Saved Credit Card',
      description:
        'The second step to create a new transaction. Here, you have the option to send the data in three diferent ways: doing a private request, a public request or a private request that uses a saved Credit Card.',
      operationId: '2.SendPaymentsWithSavedCreditCard',
    },
  })
  .get('/api/pvt/transactions/:transactionId/payments/:paymentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.PaymentDetailsParams,
    headers: ApiModel.PaymentDetailsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Transaction Process'],
      summary: 'Payment Details',
      description: 'Returns associated information details for the specified payment id.',
      operationId: 'PaymentDetails',
    },
  })
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.RefundthetransactionParams,
      headers: ApiModel.RefundthetransactionHeaders,
      body: 'RefundthetransactionRequest',
      response: { 200: t.Void() },
      detail: {
        tags: ['Transaction Flow'],
        summary: 'Refund the transaction',
        description: "Refunds transaction's value that was previously settled.",
        operationId: 'Refundthetransaction',
      },
    },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    ({ params, headers, body }) => { throw new Error('Not implemented') },
    {
      params: ApiModel.SettlethetransactionParams,
      headers: ApiModel.SettlethetransactionHeaders,
      body: 'SettlethetransactionRequest',
      response: { 200: 'SettleResponse' },
      detail: {
        tags: ['Transaction Flow'],
        summary: 'Settle the transaction',
        description: "Settles transaction's value.",
        operationId: 'Settlethetransaction',
      },
    },
  )
  .get('/api/pvt/transactions/:transactionId/settlements', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: ApiModel.TransactionSettlementDetailsParams,
    headers: ApiModel.TransactionSettlementDetailsHeaders,
    response: { 200: 'TransactionSettlementDetails' },
    detail: {
      tags: ['Transaction Process'],
      summary: 'Transaction Settlement  Details',
      description: 'Returns associated settlements data for the specified transaction id.',
      operationId: 'TransactionSettlementDetails',
    },
  })

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const _1CreateanewtransactionRequestSchema = type({
  channel: 'string',
  referenceId: 'string',
  salesChannel: 'string',
  'urn?': 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _1CreateanewtransactionRequest = typeof _1CreateanewtransactionRequestSchema.infer

export const FieldsSchema = type({
  accountId: 'string',
  address: 'string | null',
  callbackUrl: 'string',
  cardNumber: 'string',
  document: 'string',
  dueDate: 'string',
  holderName: 'string',
  validationCode: 'string',
})

export type Fields = typeof FieldsSchema.infer

export const TransactionSchema = type({ id: 'string', merchantName: 'string' })

export type Transaction = typeof TransactionSchema.infer

export const _2SendPaymentsPrivateRequestSchema = type({
  currencyCode: 'string',
  fields: FieldsSchema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsPrivateRequest = typeof _2SendPaymentsPrivateRequestSchema.infer

export const _2SendPaymentsPublicRequestSchema = type({
  currencyCode: 'string',
  fields: FieldsSchema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsPublicRequest = typeof _2SendPaymentsPublicRequestSchema.infer

export const Fields3Schema = type({
  accountId: 'string',
  address: 'string | null',
  callbackUrl: 'string',
  firstDigits: 'string',
  validationCode: 'string',
})

export type Fields3 = typeof Fields3Schema.infer

export const _2SendPaymentsWithSavedCreditCardRequestSchema = type({
  currencyCode: 'string',
  fields: Fields3Schema,
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  transaction: TransactionSchema,
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type _2SendPaymentsWithSavedCreditCardRequest =
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema.infer

export const _3SendAdditionalDataRequestSchema = type({ name: 'string', value: 'string' })

export type _3SendAdditionalDataRequest = typeof _3SendAdditionalDataRequestSchema.infer

export const _4DoauthorizationRequestSchema = type({
  prepareForRecurrency: 'boolean',
  softDescriptor: 'string',
  transactionId: 'string',
})

export type _4DoauthorizationRequest = typeof _4DoauthorizationRequestSchema.infer

export const Payment1Schema = type({ href: 'string' })

export type Payment1 = typeof Payment1Schema.infer

export const ActionSchema = type({
  connectorResponse: 'string | null',
  date: 'string',
  payment: Payment1Schema,
  paymentId: 'string',
  type: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Action = typeof ActionSchema.infer

export const AntifraudSchema = type({
  affiliationId: 'string | null',
  implementation: 'string | null',
})

export type Antifraud = typeof AntifraudSchema.infer

export const Antifraud1Schema = type({ affiliationId: 'string' })

export type Antifraud1 = typeof Antifraud1Schema.infer

export const CancellationsSchema = type({ href: 'string' })

export type Cancellations = typeof CancellationsSchema.infer

export const CancelthetransactionRequestSchema = type({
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
})

export type CancelthetransactionRequest = typeof CancelthetransactionRequestSchema.infer

export const ConfigurationSchema = type({ name: 'string', value: 'string' })

export type Configuration = typeof ConfigurationSchema.infer

export const ConnectorSchema = type({ affiliationId: 'string', implementation: 'string' })

export type Connector = typeof ConnectorSchema.infer

export const ErrorSchema = type({ code: 'string', exception: 'string | null', message: 'string' })

export type Error = typeof ErrorSchema.infer

export const FieldSchema = type({ name: 'string', value: 'string' })

export type Field = typeof FieldSchema.infer

export const Fields1Schema = type({ name: 'string', value: 'string' })

export type Fields1 = typeof Fields1Schema.infer

export const InsertAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
})

export type InsertAffiliationRequest = typeof InsertAffiliationRequestSchema.infer

export const IssuerSchema = type({ name: 'string | null' })

export type Issuer = typeof IssuerSchema.infer

export const PaymentSystemSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  implementation: 'string | null',
  name: 'string',
})

export type PaymentSystem = typeof PaymentSystemSchema.infer

export const SalesChannelSchema = type({ id: 'string' })

export type SalesChannel = typeof SalesChannelSchema.infer

export const InsertRuleRequestSchema = type({
  antifraud: AntifraudSchema,
  beginDate: 'string | null',
  condition: 'string | null',
  connector: ConnectorSchema,
  country: 'string | null',
  dateIntervals: 'string | null',
  enabled: 'boolean',
  endDate: 'string | null',
  installmentOptions: 'string | null',
  installmentsService: 'string | null',
  isDefault: 'boolean',
  isSelfAuthorized: 'string | null',
  issuer: IssuerSchema,
  multiMerchantList: 'string | null',
  name: 'string',
  paymentSystem: PaymentSystemSchema,
  requiresAuthentication: 'string | null',
  salesChannels: type(SalesChannelSchema).array().describe(''),
})

export type InsertRuleRequest = typeof InsertRuleRequestSchema.infer

export const OptionSchema = type({
  interestRate: 'number',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  value: 'number',
})

export type Option = typeof OptionSchema.infer

export const SelfSchema = type({ href: 'string' })

export type Self = typeof SelfSchema.infer

export const PaymentSchema = type({
  bin: 'string | null',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isDefault: 'boolean',
  name: 'string | null',
  self: SelfSchema,
  value: 'number',
})

export type Payment = typeof PaymentSchema.infer

export const InstallmentSchema = type({
  options: type(OptionSchema).array().describe(''),
  payment: PaymentSchema,
})

export type Installment = typeof InstallmentSchema.infer

export const InstallmentOptionsSchema = type({ interestRateMethod: 'string | null' })

export type InstallmentOptions = typeof InstallmentOptionsSchema.infer

export const InteractionsSchema = type({ href: 'string' })

export type Interactions = typeof InteractionsSchema.infer

export const InvalidRequestValueSchema = type({ error: ErrorSchema })

export type InvalidRequestValue = typeof InvalidRequestValueSchema.infer

export const PaymentDetailsResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PaymentDetailsResponse = typeof PaymentDetailsResponseSchema.infer

export const RuleSchema = type({
  antifraudImplementation: 'string | null',
  connectorImplementation: 'string',
  id: 'string',
})

export type Rule = typeof RuleSchema.infer

export const ValidatorSchema = type({
  cardCodeMask: 'string | null',
  cardCodeRegex: 'string | null',
  mask: 'string | null',
  regex: 'string | null',
  useBillingAddress: 'boolean',
  useCardHolderName: 'boolean',
  useCvv: 'boolean',
  useExpirationDate: 'boolean',
  validCardLengths: 'string | null',
  weights: type(type('number.integer >= -2147483648 & number.integer <= 2147483647').array())
    .or('null')
    .describe(''),
})

export type Validator = typeof ValidatorSchema.infer

export const PaymentSystemsResponseSchema = type({
  affiliationId: 'string | null',
  allowCommercialCondition: 'boolean',
  allowCommercialPolicy: 'boolean',
  allowCountry: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowMultiple: 'boolean',
  allowNotification: 'boolean',
  allowPeriod: 'boolean',
  antifraudConnectorImplementation: 'string | null',
  connectorId: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  connectorImplementation: 'string',
  description: 'string | null',
  dueDate: 'string',
  fields: 'string | null',
  groupName: 'string',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  implementation: 'string',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  isSelfAuthorized: 'boolean',
  name: 'string',
  requiresDocument: 'boolean',
  requiresPhone: 'boolean',
  rules: type(RuleSchema).array().describe(''),
  validator: ValidatorSchema,
})

export type PaymentSystemsResponse = typeof PaymentSystemsResponseSchema.infer

export const PaymentsSchema = type({ href: 'string' })

export type Payments = typeof PaymentsSchema.infer

export const PaymentsByTransactionResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type PaymentsByTransactionResponse = typeof PaymentsByTransactionResponseSchema.infer

export const ReceivePaymentsResponseSchema = type({
  ConnectorResponses: 'string | null',
  ShowConnectorResponses: 'boolean',
  allowInstallments: 'boolean',
  allowIssuer: 'boolean',
  allowNotification: 'boolean',
  connector: 'string',
  connectorResponse: 'string | null',
  currencyCode: 'string | null',
  description: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  group: 'string',
  id: 'string',
  installments: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsInterestRate: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  installmentsValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isAvailable: 'boolean',
  isCustom: 'boolean',
  merchantName: 'string | null',
  paymentSystem: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  paymentSystemName: 'string',
  provider: 'string | null',
  referenceValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  returnCode: 'string | null',
  returnMessage: 'string | null',
  self: SelfSchema,
  sheets: 'string | null',
  status: 'string',
  tid: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ReceivePaymentsResponse = typeof ReceivePaymentsResponseSchema.infer

export const RefundsSchema = type({ href: 'string' })

export type Refunds = typeof RefundsSchema.infer

export const RefundthetransactionRequestSchema = type({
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
})

export type RefundthetransactionRequest = typeof RefundthetransactionRequestSchema.infer

export const RequestSchema = type({
  date: 'string',
  id: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Request = typeof RequestSchema.infer

export const RuleByIdRequestSchema = type({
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
})

export type RuleByIdRequest = typeof RuleByIdRequestSchema.infer

export const SettleResponseSchema = type({
  cancelledValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  connectorRefundedValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string | null',
  processingDate: 'string',
  refundedToken: 'string | null',
  refundedValue: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  status: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  statusDetail: 'string',
  token: 'string',
})

export type SettleResponse = typeof SettleResponseSchema.infer

export const SettlementsSchema = type({ href: 'string' })

export type Settlements = typeof SettlementsSchema.infer

export const SettlethetransactionRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type SettlethetransactionRequest = typeof SettlethetransactionRequestSchema.infer

export const StartTransactionResponseSchema = type({
  acceptHeader: 'string | null',
  antifraudAffiliationId: 'string | null',
  antifraudTid: 'string | null',
  authorizationDate: 'string | null',
  authorizationToken: 'string | null',
  buyer: 'string | null',
  cancelationDate: 'string | null',
  cancelationToken: 'string | null',
  cancellations: CancellationsSchema,
  channel: 'string',
  commitmentDate: 'string | null',
  commitmentToken: 'string | null',
  fields: type(FieldSchema).array().describe(''),
  id: 'string',
  interactions: InteractionsSchema,
  ipAddress: 'string | null',
  markedForRecurrence: 'boolean',
  owner: 'string',
  payments: PaymentsSchema,
  receiverUri: 'string',
  referenceKey: 'string',
  refundingDate: 'string | null',
  refundingToken: 'string | null',
  refunds: RefundsSchema,
  salesChannel: 'string',
  settlements: SettlementsSchema,
  softDescriptor: 'string | null',
  startDate: 'string',
  status: 'string',
  timeoutStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalRefunds: 'number',
  transactionId: 'string',
  urn: 'string | null',
  userAgent: 'string | null',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type StartTransactionResponse = typeof StartTransactionResponseSchema.infer

export const TransactionDetailsResponseSchema = type({
  acceptHeader: 'string',
  antifraudAffiliationId: 'string | null',
  antifraudTid: 'string | null',
  authorizationDate: 'string | null',
  authorizationToken: 'string | null',
  buyer: 'string | null',
  cancelationDate: 'string | null',
  cancelationToken: 'string | null',
  cancellations: CancellationsSchema,
  channel: 'string',
  commitmentDate: 'string | null',
  commitmentToken: 'string | null',
  fields: type(Fields1Schema).array().describe(''),
  id: 'string',
  interactions: InteractionsSchema,
  ipAddress: 'string',
  markedForRecurrence: 'boolean',
  owner: 'string',
  payments: PaymentsSchema,
  receiverUri: 'string | null',
  referenceKey: 'string',
  refundingDate: 'string | null',
  refundingToken: 'string | null',
  refunds: RefundsSchema,
  salesChannel: 'string',
  settlements: SettlementsSchema,
  softDescriptor: 'string | null',
  startDate: 'string',
  status: 'string',
  timeoutStatus: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  totalRefunds: 'number',
  transactionId: 'string',
  urn: 'string | null',
  userAgent: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type TransactionDetailsResponse = typeof TransactionDetailsResponseSchema.infer

export const TransactionSettlementDetailsSchema = type({
  actions: type(ActionSchema).array().describe(''),
  requests: type(RequestSchema).array().describe(''),
})

export type TransactionSettlementDetails = typeof TransactionSettlementDetailsSchema.infer

export const UpdateAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  id: 'string',
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
})

export type UpdateAffiliationRequest = typeof UpdateAffiliationRequestSchema.infer

export const ValidRequestSchema = type({
  installments: type(InstallmentSchema).array().describe(''),
  value: 'number',
})

export type ValidRequest = typeof ValidRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

export const postApiPubTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  query: { '~standard': type({ orderId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': type(_2SendPaymentsPublicRequestSchema).array().describe('')['~standard'] },
})

export const getApiPvtAffiliationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const postApiPvtAffiliationsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
  json: { '~standard': InsertAffiliationRequestSchema['~standard'] },
})

export const getApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: { '~standard': type({ affiliationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const putApiPvtAffiliationsAffiliationIdHandler = defineHandler({
  param: { '~standard': type({ affiliationId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': UpdateAffiliationRequestSchema['~standard'] },
})

export const getApiPvtInstallmentsHandler = defineHandler({
  query: {
    '~standard': type({
      'request.value': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.salesChannel?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].id?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].value?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'request.paymentDetails[0].bin?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const getApiPvtMerchantsPaymentSystemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const getApiPvtRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const postApiPvtRulesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': InsertRuleRequestSchema['~standard'] },
})

export const getApiPvtRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const putApiPvtRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      accept: 'string',
      'content-type': 'string',
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
    })['~standard'],
  },
  json: { '~standard': RuleByIdRequestSchema['~standard'] },
})

export const deleteApiPvtRulesRuleIdHandler = defineHandler({
  param: { '~standard': type({ ruleId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const postApiPvtTransactionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': _1CreateanewtransactionRequestSchema['~standard'] },
})

export const getApiPvtTransactionsTransactionIdHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const postApiPvtTransactionsTransactionIdAdditionalDataHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      'name?': type('string').describe('Type of data that will be added to the transaction.'),
      'value?': type('string').describe('Data to be added to the transaction.'),
    }).describe('')['~standard'],
  },
})

export const postApiPvtTransactionsTransactionIdAuthorizationRequestHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': _4DoauthorizationRequestSchema['~standard'] },
})

export const postApiPvtTransactionsTransactionIdCancellationRequestHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': CancelthetransactionRequestSchema['~standard'] },
})

export const postApiPvtTransactionsTransactionIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type(_2SendPaymentsWithSavedCreditCardRequestSchema).array().describe('')[
      '~standard'
    ],
  },
})

export const getApiPvtTransactionsTransactionIdPaymentsPaymentIdHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string', paymentId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
})

export const postApiPvtTransactionsTransactionIdRefundingRequestHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': RefundthetransactionRequestSchema['~standard'] },
})

export const postApiPvtTransactionsTransactionIdSettlementRequestHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      accept: 'string',
      'content-type': 'string',
    })['~standard'],
  },
  json: { '~standard': SettlethetransactionRequestSchema['~standard'] },
  response: { '~standard': SettleResponseSchema['~standard'] },
})

export const getApiPvtTransactionsTransactionIdSettlementsHandler = defineHandler({
  param: { '~standard': type({ transactionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-provider-api-appkey': 'string',
      'x-provider-api-apptoken': 'string',
      'content-type': 'string',
      accept: 'string',
    })['~standard'],
  },
  response: { '~standard': TransactionSettlementDetailsSchema['~standard'] },
})

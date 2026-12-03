import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const _1CreateanewtransactionRequestSchema = type({
  channel: 'string',
  referenceId: 'string',
  salesChannel: 'string',
  'urn?': 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: '1.CreateanewtransactionRequest' })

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
}).configure({ ref: 'Fields' })

export type Fields = typeof FieldsSchema.infer

export const TransactionSchema = type({ id: 'string', merchantName: 'string' }).configure({
  ref: 'Transaction',
})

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
}).configure({ ref: '2.SendPaymentsPrivateRequest' })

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
}).configure({ ref: '2.SendPaymentsPublicRequest' })

export type _2SendPaymentsPublicRequest = typeof _2SendPaymentsPublicRequestSchema.infer

export const Fields3Schema = type({
  accountId: 'string',
  address: 'string | null',
  callbackUrl: 'string',
  firstDigits: 'string',
  validationCode: 'string',
}).configure({ ref: 'Fields3' })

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
}).configure({ ref: '2.SendPaymentsWithSavedCreditCardRequest' })

export type _2SendPaymentsWithSavedCreditCardRequest =
  typeof _2SendPaymentsWithSavedCreditCardRequestSchema.infer

export const _3SendAdditionalDataRequestSchema = type({
  name: 'string',
  value: 'string',
}).configure({ ref: '3.SendAdditionalDataRequest' })

export type _3SendAdditionalDataRequest = typeof _3SendAdditionalDataRequestSchema.infer

export const _4DoauthorizationRequestSchema = type({
  prepareForRecurrency: 'boolean',
  softDescriptor: 'string',
  transactionId: 'string',
}).configure({ ref: '4.DoauthorizationRequest' })

export type _4DoauthorizationRequest = typeof _4DoauthorizationRequestSchema.infer

export const Payment1Schema = type({ href: 'string' }).configure({ ref: 'Payment1' })

export type Payment1 = typeof Payment1Schema.infer

export const ActionSchema = type({
  connectorResponse: 'string | null',
  date: 'string',
  payment: Payment1Schema,
  paymentId: 'string',
  type: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AntifraudSchema = type({
  affiliationId: 'string | null',
  implementation: 'string | null',
}).configure({ ref: 'Antifraud' })

export type Antifraud = typeof AntifraudSchema.infer

export const Antifraud1Schema = type({ affiliationId: 'string' }).configure({ ref: 'Antifraud1' })

export type Antifraud1 = typeof Antifraud1Schema.infer

export const CancellationsSchema = type({ href: 'string' }).configure({ ref: 'Cancellations' })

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
}).configure({ ref: 'CancelthetransactionRequest' })

export type CancelthetransactionRequest = typeof CancelthetransactionRequestSchema.infer

export const ConfigurationSchema = type({ name: 'string', value: 'string' }).configure({
  ref: 'Configuration',
})

export type Configuration = typeof ConfigurationSchema.infer

export const ConnectorSchema = type({
  affiliationId: 'string',
  implementation: 'string',
}).configure({ ref: 'Connector' })

export type Connector = typeof ConnectorSchema.infer

export const ErrorSchema = type({
  code: 'string',
  exception: 'string | null',
  message: 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const FieldSchema = type({ name: 'string', value: 'string' }).configure({ ref: 'Field' })

export type Field = typeof FieldSchema.infer

export const Fields1Schema = type({ name: 'string', value: 'string' }).configure({ ref: 'Fields1' })

export type Fields1 = typeof Fields1Schema.infer

export const InsertAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
}).configure({ ref: 'InsertAffiliationRequest' })

export type InsertAffiliationRequest = typeof InsertAffiliationRequestSchema.infer

export const IssuerSchema = type({ name: 'string | null' }).configure({ ref: 'Issuer' })

export type Issuer = typeof IssuerSchema.infer

export const PaymentSystemSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  implementation: 'string | null',
  name: 'string',
}).configure({ ref: 'PaymentSystem' })

export type PaymentSystem = typeof PaymentSystemSchema.infer

export const SalesChannelSchema = type({ id: 'string' }).configure({ ref: 'SalesChannel' })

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
}).configure({ ref: 'InsertRuleRequest' })

export type InsertRuleRequest = typeof InsertRuleRequestSchema.infer

export const OptionSchema = type({
  interestRate: 'number',
  quantity: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  value: 'number',
}).configure({ ref: 'Option' })

export type Option = typeof OptionSchema.infer

export const SelfSchema = type({ href: 'string' }).configure({ ref: 'Self' })

export type Self = typeof SelfSchema.infer

export const PaymentSchema = type({
  bin: 'string | null',
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  isDefault: 'boolean',
  name: 'string | null',
  self: SelfSchema,
  value: 'number',
}).configure({ ref: 'Payment' })

export type Payment = typeof PaymentSchema.infer

export const InstallmentSchema = type({
  options: type(OptionSchema).array().describe(''),
  payment: PaymentSchema,
}).configure({ ref: 'Installment' })

export type Installment = typeof InstallmentSchema.infer

export const InstallmentOptionsSchema = type({ interestRateMethod: 'string | null' }).configure({
  ref: 'InstallmentOptions',
})

export type InstallmentOptions = typeof InstallmentOptionsSchema.infer

export const InteractionsSchema = type({ href: 'string' }).configure({ ref: 'Interactions' })

export type Interactions = typeof InteractionsSchema.infer

export const InvalidRequestValueSchema = type({ error: ErrorSchema }).configure({
  ref: 'InvalidRequestValue',
})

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
}).configure({ ref: 'PaymentDetailsResponse' })

export type PaymentDetailsResponse = typeof PaymentDetailsResponseSchema.infer

export const RuleSchema = type({
  antifraudImplementation: 'string | null',
  connectorImplementation: 'string',
  id: 'string',
}).configure({ ref: 'Rule' })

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
}).configure({ ref: 'Validator' })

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
}).configure({ ref: 'PaymentSystemsResponse' })

export type PaymentSystemsResponse = typeof PaymentSystemsResponseSchema.infer

export const PaymentsSchema = type({ href: 'string' }).configure({ ref: 'Payments' })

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
}).configure({ ref: 'PaymentsByTransactionResponse' })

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
}).configure({ ref: 'ReceivePaymentsResponse' })

export type ReceivePaymentsResponse = typeof ReceivePaymentsResponseSchema.infer

export const RefundsSchema = type({ href: 'string' }).configure({ ref: 'Refunds' })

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
}).configure({ ref: 'RefundthetransactionRequest' })

export type RefundthetransactionRequest = typeof RefundthetransactionRequestSchema.infer

export const RequestSchema = type({
  date: 'string',
  id: 'string',
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Request' })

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
}).configure({ ref: 'RuleByIdRequest' })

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
}).configure({ ref: 'SettleResponse' })

export type SettleResponse = typeof SettleResponseSchema.infer

export const SettlementsSchema = type({ href: 'string' }).configure({ ref: 'Settlements' })

export type Settlements = typeof SettlementsSchema.infer

export const SettlethetransactionRequestSchema = type({
  value: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'SettlethetransactionRequest' })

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
}).configure({ ref: 'StartTransactionResponse' })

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
}).configure({ ref: 'TransactionDetailsResponse' })

export type TransactionDetailsResponse = typeof TransactionDetailsResponseSchema.infer

export const TransactionSettlementDetailsSchema = type({
  actions: type(ActionSchema).array().describe(''),
  requests: type(RequestSchema).array().describe(''),
}).configure({ ref: 'TransactionSettlementDetails' })

export type TransactionSettlementDetails = typeof TransactionSettlementDetailsSchema.infer

export const UpdateAffiliationRequestSchema = type({
  configuration: type(ConfigurationSchema).array().describe(''),
  id: 'string',
  implementation: 'string',
  isConfigured: 'boolean',
  isdelivered: 'boolean',
  name: 'string',
}).configure({ ref: 'UpdateAffiliationRequest' })

export type UpdateAffiliationRequest = typeof UpdateAffiliationRequestSchema.infer

export const ValidRequestSchema = type({
  installments: type(InstallmentSchema).array().describe(''),
  value: 'number',
}).configure({ ref: 'ValidRequest' })

export type ValidRequest = typeof ValidRequestSchema.infer

export const AppKeySecurityScheme = { in: 'header', name: 'X-VTEX-API-AppKey', type: 'apiKey' }
export const AppTokenSecurityScheme = { in: 'header', name: 'X-VTEX-API-AppToken', type: 'apiKey' }

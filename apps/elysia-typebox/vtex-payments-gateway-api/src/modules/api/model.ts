import { t, type UnwrapSchema } from 'elysia'
import {
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
  _3SendAdditionalDataRequestSchema,
} from '../../components/schemas'

export const ApiModel = {
  _2SendPaymentsPublicParams: t.Object({ transactionId: t.String() }),
  _2SendPaymentsPublicQuery: t.Object({ orderId: t.String({ example: '{{orderId}}' }) }),
  _2SendPaymentsPublicHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  _2SendPaymentsPublicBody: t.Array(_2SendPaymentsPublicRequestSchema, { description: '' }),
  AffiliationsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  InsertAffiliationHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  AffiliationByIdParams: t.Object({
    affiliationId: t.String({ example: 'e046d326-5421-45ab-95ae-f13d37f260b5' }),
  }),
  AffiliationByIdHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  UpdateAffiliationParams: t.Object({
    affiliationId: t.String({ example: 'e046d326-5421-45ab-95ae-f13d37f260b5' }),
  }),
  UpdateAffiliationHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  InstallmentsoptionsQuery: t.Object({
    'request.value': t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: 10,
    }),
    'request.salesChannel': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 1 }),
    ),
    'request.paymentDetails[0].id': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 2 }),
    ),
    'request.paymentDetails[0].value': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 10 }),
    ),
    'request.paymentDetails[0].bin': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, example: 411111 }),
    ),
  }),
  InstallmentsoptionsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  AvailablePaymentMethodsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  RulesHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  InsertRuleHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  RuleByIdParams: t.Object({ ruleId: t.String() }),
  RuleByIdHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  PutRuleByIdParams: t.Object({ ruleId: t.String() }),
  PutRuleByIdHeaders: t.Object({
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
  }),
  RuleParams: t.Object({ ruleId: t.String() }),
  RuleHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  _1CreateanewtransactionHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  TransactionDetailsParams: t.Object({ transactionId: t.String() }),
  TransactionDetailsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  _3SendAdditionalDataParams: t.Object({ transactionId: t.String() }),
  _3SendAdditionalDataHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  _3SendAdditionalDataBody: t.Array(_3SendAdditionalDataRequestSchema, { description: '' }),
  _4DoauthorizationParams: t.Object({ transactionId: t.String() }),
  _4DoauthorizationHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  CancelthetransactionParams: t.Object({ transactionId: t.String() }),
  CancelthetransactionHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  _2SendPaymentsWithSavedCreditCardParams: t.Object({ transactionId: t.String() }),
  _2SendPaymentsWithSavedCreditCardHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  _2SendPaymentsWithSavedCreditCardBody: t.Array(_2SendPaymentsWithSavedCreditCardRequestSchema, {
    description: '',
  }),
  PaymentDetailsParams: t.Object({ transactionId: t.String(), paymentId: t.String() }),
  PaymentDetailsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
  RefundthetransactionParams: t.Object({ transactionId: t.String() }),
  RefundthetransactionHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  SettlethetransactionParams: t.Object({ transactionId: t.String() }),
  SettlethetransactionHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    accept: t.String({ example: 'application/json' }),
    'content-type': t.String({ example: 'application/json' }),
  }),
  TransactionSettlementDetailsParams: t.Object({ transactionId: t.String() }),
  TransactionSettlementDetailsHeaders: t.Object({
    'x-provider-api-appkey': t.String({ example: '{{X-PROVIDER-API-AppKey}}' }),
    'x-provider-api-apptoken': t.String({ example: '{{X-PROVIDER-API-AppToken}}' }),
    'content-type': t.String({ example: 'application/json' }),
    accept: t.String({ example: 'application/json' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }

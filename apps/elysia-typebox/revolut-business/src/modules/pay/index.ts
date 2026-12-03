import { Elysia } from 'elysia'
import {
  ChargeBearerSchema,
  CurrencySchema,
  ErrorSchema,
  ErrorWithIdSchema,
  ExchangeReasonCodeSchema,
  IndicativeQuoteEstimatedArrivalSchema,
  IndicativeQuoteFeeSchema,
  IndicativeQuoteFeeBreakdownSchema,
  IndicativeQuoteRequestSchema,
  IndicativeQuoteResponseSchema,
  MoneySchema,
  PaymentReceiverSchema,
  PaymentRequirementsFieldSchema,
  PaymentRequirementsFieldOptionSchema,
  PaymentRequirementsFieldRegexSchema,
  PaymentRequirementsFieldValidationSchema,
  PaymentRequirementsRequestSchema,
  PaymentRequirementsResponseSchema,
  SimpleFeeSchema,
  TransactionPaymentRequestSchema,
  TransactionStateSchema,
  TransferReasonCodeSchema,
  TransferResponseSchema,
} from '../../components/schemas'
import { PayModel } from './model'

export const pay = new Elysia()
  .model({
    ChargeBearer: ChargeBearerSchema,
    Currency: CurrencySchema,
    Error: ErrorSchema,
    ErrorWithId: ErrorWithIdSchema,
    ExchangeReasonCode: ExchangeReasonCodeSchema,
    IndicativeQuoteEstimatedArrival: IndicativeQuoteEstimatedArrivalSchema,
    IndicativeQuoteFee: IndicativeQuoteFeeSchema,
    IndicativeQuoteFeeBreakdown: IndicativeQuoteFeeBreakdownSchema,
    IndicativeQuoteRequest: IndicativeQuoteRequestSchema,
    IndicativeQuoteResponse: IndicativeQuoteResponseSchema,
    Money: MoneySchema,
    PaymentReceiver: PaymentReceiverSchema,
    PaymentRequirementsField: PaymentRequirementsFieldSchema,
    PaymentRequirementsFieldOption: PaymentRequirementsFieldOptionSchema,
    PaymentRequirementsFieldRegex: PaymentRequirementsFieldRegexSchema,
    PaymentRequirementsFieldValidation: PaymentRequirementsFieldValidationSchema,
    PaymentRequirementsRequest: PaymentRequirementsRequestSchema,
    PaymentRequirementsResponse: PaymentRequirementsResponseSchema,
    SimpleFee: SimpleFeeSchema,
    TransactionPaymentRequest: TransactionPaymentRequestSchema,
    TransactionState: TransactionStateSchema,
    TransferReasonCode: TransferReasonCodeSchema,
    TransferResponse: TransferResponseSchema,
  })
  .post('/pay', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayModel.createPaymentHeaders,
    body: 'TransactionPaymentRequest',
    response: { 200: 'TransferResponse', 400: 'Error', default: 'Error' },
    detail: {
      tags: ['Transfers'],
      summary: 'Create a transfer to another account or card',
      description:
        'Make a payment to a counterparty. You can choose either a bank transfer or a card transfer. The resulting transaction has the type `transfer`.\n\nIf you make the payment to another Revolut account, either business or personal, the transaction is executed instantly.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\n\nFor more details, see the guides: [Send money via bank transfer](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers) and [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'createPayment',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    },
  })
  .post('/pay/indicative-quote', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayModel.getIndicativeQuoteHeaders,
    body: 'IndicativeQuoteRequest',
    response: { 200: 'IndicativeQuoteResponse', 400: 'ErrorWithId', default: 'ErrorWithId' },
    detail: {
      tags: ['Transfers'],
      summary: 'Get an indicative quote for a transfer',
      description:
        'Get a non-binding estimate of fees, the exchange rate, and the expected delivery time for a potential [transfer](https://developer.revolut.com/docs/api/business#create-payment).\nNo money is moved and no resource is created.\n\nThe request mirrors the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment) that is used to initiate a transfer, but it excludes irrelevant fields that do not affect pricing or delivery time, such as the request ID or reference.\n\nIf the counterparty has multiple payment methods available, for example, 2 accounts, or 1 account and 1 card, you **must specify the account or card** to which you want to transfer the money (`receiver.account_id` or `receiver.card_id` respectively).\nNote that in a single request, you can specify either an account or a card, but not both.\n\n:::note[Sandbox behaviour]\nIn Sandbox, this feature is only available for testing.\nWhile **incomplete** or **invalid requests** will return production-like error responses, **complete and valid requests** in Sandbox do not return real values and `estimated_arrival` will always return `instant`.\n:::\n\nFor more details, see the guides: **Check costs and delivery time before paying** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-costs-and-delivery-time-before-paying) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-costs-and-delivery-time-before-paying).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getIndicativeQuote',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    },
  })
  .post('/pay/fields', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PayModel.getPaymentRequirementsHeaders,
    body: 'PaymentRequirementsRequest',
    response: { 200: 'PaymentRequirementsResponse', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Transfers'],
      summary: 'Check transfer field requirements',
      description:
        'Retrieve the list of conditionally required or applicable fields for a specific transfer destination together with their constraints.\n\n:::note [Note]\nThis feature is not available in Sandbox.\n:::\n\nWhen creating a payment via the [`/pay` endpoint](https://developer.revolut.com/docs/api/business#create-payment), certain fields (such as `transfer_reason_code`, `charge_bearer`, or `exchange_reason_code`) become required or applicable depending on the source account, destination corridor, and business profile.\nThis read-only endpoint allows you to discover these contextual fields dynamically, along with their validation rules and available options.\n\n:::tip\nA **destination corridor** is a specific combination of bank country and currency representing a supported payment destination (e.g. GBP to GB, USD to US).\n:::\n\nOnly the fields relevant to the specific context are returned.\nUniversally required fields (such as `amount`, `account_id`, `receiver`, and `request_id`) are always required and are intentionally excluded from this response.\n\nFor more details, see the guides: **Check transfer field requirements** section in [Bank transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/bank-transfers#check-transfer-field-requirements) or [Card transfers](https://developer.revolut.com/docs/guides/manage-accounts/transfers/card-transfers#check-transfer-field-requirements).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Transfers** | Payments | Write | `payments:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'getPaymentRequirements',
      security: [{ ApiKey: [] }, { AccessToken: ['READ', 'PAY'] }],
    },
  })

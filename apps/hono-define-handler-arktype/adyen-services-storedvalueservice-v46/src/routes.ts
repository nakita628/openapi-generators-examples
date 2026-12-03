import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AmountSchema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe(
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    ),
  value: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    ),
  '+': 'reject',
})

export type Amount = typeof AmountSchema.infer

export const ServiceErrorSchema = type({
  'additionalData?': type({ '[string]': 'string' }).describe(
    'Contains additional information about the payment. Some data fields are included only if you select them first. Go to **Customer Area** > **Developers** > **Additional data**.',
  ),
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
  '+': 'reject',
})

export type ServiceError = typeof ServiceErrorSchema.infer

export const StoredValueBalanceCheckRequestSchema = type({
  'amount?': AmountSchema.describe('The amount information for the transaction.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'recurringDetailReference?': 'string',
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': 'string',
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  '+': 'reject',
})

export type StoredValueBalanceCheckRequest = typeof StoredValueBalanceCheckRequestSchema.infer

export const StoredValueBalanceCheckResponseSchema = type({
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueBalanceCheckResponse = typeof StoredValueBalanceCheckResponseSchema.infer

export const StoredValueBalanceMergeRequestSchema = type({
  'amount?': AmountSchema.describe('The amount information for the transaction.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'recurringDetailReference?': 'string',
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': 'string',
  sourcePaymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the source payment method and its specific information if available. Note that type should not be included since it is inferred from the (target) payment method',
  ),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  '+': 'reject',
})

export type StoredValueBalanceMergeRequest = typeof StoredValueBalanceMergeRequestSchema.infer

export const StoredValueBalanceMergeResponseSchema = type({
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
  ),
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueBalanceMergeResponse = typeof StoredValueBalanceMergeResponseSchema.infer

export const StoredValueIssueRequestSchema = type({
  'amount?': AmountSchema.describe('The amount information for the transaction.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'recurringDetailReference?': 'string',
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': 'string',
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  '+': 'reject',
})

export type StoredValueIssueRequest = typeof StoredValueIssueRequestSchema.infer

export const StoredValueIssueResponseSchema = type({
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
  ),
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'paymentMethod?': type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueIssueResponse = typeof StoredValueIssueResponseSchema.infer

export const StoredValueLoadRequestSchema = type({
  amount: AmountSchema.describe('The amount information for the transaction.'),
  'loadType?': type("'merchandiseReturn' | 'load'").describe(
    "The type of load you are trying to do, when absent we default to 'load'",
  ),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'recurringDetailReference?': 'string',
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': 'string',
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  '+': 'reject',
})

export type StoredValueLoadRequest = typeof StoredValueLoadRequestSchema.infer

export const StoredValueLoadResponseSchema = type({
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
  ),
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueLoadResponse = typeof StoredValueLoadResponseSchema.infer

export const StoredValueStatusChangeRequestSchema = type({
  'amount?': AmountSchema.describe('The amount information for the transaction.'),
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  paymentMethod: type({ '[string]': 'string' }).describe(
    'The collection that contains the type of the payment method and its specific information if available',
  ),
  'recurringDetailReference?': 'string',
  reference: type('string').describe(
    'The reference to uniquely identify a payment. This reference is used in all communication with you about the payment status. We recommend using a unique value per payment; however, it is not a requirement.\nIf you need to provide multiple references for a transaction, separate them with hyphens ("-").\nMaximum length: 80 characters.',
  ),
  'shopperInteraction?': type("'Ecommerce' | 'ContAuth' | 'Moto' | 'POS'").describe(
    'Specifies the sales channel, through which the shopper gives their card details, and whether the shopper is a returning customer.\nFor the web service API, Adyen assumes Ecommerce shopper interaction by default.\n\nThis field has the following possible values:\n* `Ecommerce` - Online transactions where the cardholder is present (online). For better authorisation rates, we recommend sending the card security code (CSC) along with the request.\n* `ContAuth` - Card on file and/or subscription transactions, where the cardholder is known to the merchant (returning customer). If the shopper is present (online), you can supply also the CSC to improve authorisation (one-click payment).\n* `Moto` - Mail-order and telephone-order transactions where the shopper is in contact with the merchant via email or telephone.\n* `POS` - Point-of-sale transactions where the shopper is physically present to make a payment using a secure payment terminal.',
  ),
  'shopperReference?': 'string',
  status: type("'active' | 'inactive'").describe('The status you want to change to'),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  '+': 'reject',
})

export type StoredValueStatusChangeRequest = typeof StoredValueStatusChangeRequestSchema.infer

export const StoredValueStatusChangeResponseSchema = type({
  'authCode?': type('string').describe(
    'Authorisation code:\n* When the payment is authorised, this field holds the authorisation code for the payment.\n* When the payment is not authorised, this field is empty.',
  ),
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueStatusChangeResponse = typeof StoredValueStatusChangeResponseSchema.infer

export const StoredValueVoidRequestSchema = type({
  merchantAccount: type('string').describe(
    'The merchant account identifier, with which you want to process the transaction.',
  ),
  originalReference: type('string').describe('The original pspReference of the payment to modify.'),
  'reference?': type('string').describe(
    'Your reference for the payment modification. This reference is visible in Customer Area and in reports.\nMaximum length: 80 characters.',
  ),
  'store?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('The physical store, for which this payment is processed.'),
  'tenderReference?': type('string').describe('The reference of the tender.'),
  'uniqueTerminalId?': type('string').describe('The unique ID of a POS terminal.'),
  '+': 'reject',
})

export type StoredValueVoidRequest = typeof StoredValueVoidRequestSchema.infer

export const StoredValueVoidResponseSchema = type({
  'currentBalance?': AmountSchema.describe('The balance currently on the payment method.'),
  'pspReference?': type('string').describe(
    "Adyen's 16-character string reference associated with the transaction/request. This value is globally unique; quote it when communicating with us about this request.",
  ),
  'refusalReason?': type('string').describe(
    "If the transaction is refused or an error occurs, this field holds Adyen's mapped reason for the refusal or a description of the error.\n\nWhen a transaction fails, the authorisation response includes `resultCode` and `refusalReason` values.",
  ),
  'resultCode?': type("'Success' | 'Refused' | 'Error' | 'NotEnoughBalance'").describe(
    'The result of the payment. Possible values:\n\n* **Success** – The operation has been completed successfully. \n* **Refused** – The operation was refused. The reason is given in the `refusalReason` field. \n* **Error** – There was an error when the operation was processed. The reason is given in the `refusalReason` field. \n* **NotEnoughBalance** – The amount on the payment method is lower than the amount given in the request. Only applicable to balance checks. \n',
  ),
  'thirdPartyRefusalReason?': type('string').describe(
    'Raw refusal reason received from the third party, where available',
  ),
  '+': 'reject',
})

export type StoredValueVoidResponse = typeof StoredValueVoidResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postChangeStatusHandler = defineHandler({
  json: { '~standard': StoredValueStatusChangeRequestSchema['~standard'] },
  response: { '~standard': StoredValueStatusChangeResponseSchema['~standard'] },
})

export const postCheckBalanceHandler = defineHandler({
  json: { '~standard': StoredValueBalanceCheckRequestSchema['~standard'] },
  response: { '~standard': StoredValueBalanceCheckResponseSchema['~standard'] },
})

export const postIssueHandler = defineHandler({
  json: { '~standard': StoredValueIssueRequestSchema['~standard'] },
  response: { '~standard': StoredValueIssueResponseSchema['~standard'] },
})

export const postLoadHandler = defineHandler({
  json: { '~standard': StoredValueLoadRequestSchema['~standard'] },
  response: { '~standard': StoredValueLoadResponseSchema['~standard'] },
})

export const postMergeBalanceHandler = defineHandler({
  json: { '~standard': StoredValueBalanceMergeRequestSchema['~standard'] },
  response: { '~standard': StoredValueBalanceMergeResponseSchema['~standard'] },
})

export const postVoidTransactionHandler = defineHandler({
  json: { '~standard': StoredValueVoidRequestSchema['~standard'] },
  response: { '~standard': StoredValueVoidResponseSchema['~standard'] },
})

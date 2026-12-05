import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AmountSchema = type({
  currency: type('string').describe(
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
}).configure({ ref: 'Amount' })

export type Amount = typeof AmountSchema.infer

export const ExchangeSideSchema = type("'buy' | 'sell'").configure({ ref: 'ExchangeSide' })

export type ExchangeSide = typeof ExchangeSideSchema.infer

export const RateTypeSchema = type(
  "'splitPayment' | 'balanceConversion' | 'transfer' | 'splitRefund' | 'mcpDirect'",
).configure({ ref: 'RateType' })

export type RateType = typeof RateTypeSchema.infer

export const CalculateRateRequestItemSchema = type({
  exchangeSide: ExchangeSideSchema.describe(
    'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
  ),
  sourceAmount: AmountSchema.describe(
    'An object specifying the currency and value for which you want to perform an exchange calculation.',
  ),
  targetCurrency: type('string').describe(
    'The currency to which you want to convert the source amount.',
  ),
  type: RateTypeSchema.describe(
    'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
  ),
})
  .describe('The request parameters required to calculate an amount in a different currency.')
  .configure({ ref: 'CalculateRateRequestItem' })

export type CalculateRateRequestItem = typeof CalculateRateRequestItemSchema.infer

export const CalculateRateRequestSchema = type({
  exchangeCalculations: type(type(CalculateRateRequestItemSchema).array())
    .and(type('1 <= unknown[] <= 1000'))
    .describe(
      'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
    ),
})
  .describe('The request to calculate an amount in a different currency.')
  .configure({ ref: 'CalculateRateRequest' })

export type CalculateRateRequest = typeof CalculateRateRequestSchema.infer

export const CalculateRateResponseItemSchema = type({
  'appliedExchangeRate?': type('number').describe(
    "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
  ),
  'exchangeSide?': type('string').describe(
    'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
  ),
  'sourceAmount?': AmountSchema.describe(
    'The currency of the amount you converted (the source amount).',
  ),
  'targetAmount?': AmountSchema.describe(
    'An object specifying the currency and value to which you want to convert the source amount (the target amount).',
  ),
  'type?': type('string').describe(
    'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
  ),
})
  .describe(
    'The response parameters returned when you calculate an amount in a different currency.',
  )
  .configure({ ref: 'CalculateRateResponseItem' })

export type CalculateRateResponseItem = typeof CalculateRateResponseItemSchema.infer

export const CalculateRateResponseSchema = type({
  'exchangeCalculations?': type(CalculateRateResponseItemSchema)
    .array()
    .describe(
      'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
    ),
})
  .describe('The response returned when you calculate an amount in a different currency.')
  .configure({ ref: 'CalculateRateResponse' })

export type CalculateRateResponse = typeof CalculateRateResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
}).configure({ ref: 'InvalidField' })

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
})
  .describe('Standardized error response following RFC-7807 format')
  .configure({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

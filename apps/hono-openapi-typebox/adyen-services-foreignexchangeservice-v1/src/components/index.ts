import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const ExchangeSideSchema = Type.Union([Type.Literal('buy'), Type.Literal('sell')], {
  ref: 'ExchangeSide',
})

export type ExchangeSide = Static<typeof ExchangeSideSchema>

export const RateTypeSchema = Type.Union(
  [
    Type.Literal('splitPayment'),
    Type.Literal('balanceConversion'),
    Type.Literal('transfer'),
    Type.Literal('splitRefund'),
    Type.Literal('mcpDirect'),
  ],
  { ref: 'RateType' },
)

export type RateType = Static<typeof RateTypeSchema>

export const CalculateRateRequestItemSchema = Type.Object(
  {
    exchangeSide: ExchangeSideSchema,
    sourceAmount: AmountSchema,
    targetCurrency: Type.String({
      description: 'The currency to which you want to convert the source amount.',
    }),
    type: RateTypeSchema,
  },
  {
    ref: 'CalculateRateRequestItem',
    description: 'The request parameters required to calculate an amount in a different currency.',
  },
)

export type CalculateRateRequestItem = Static<typeof CalculateRateRequestItemSchema>

export const CalculateRateRequestSchema = Type.Object(
  {
    exchangeCalculations: Type.Array(CalculateRateRequestItemSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
    }),
  },
  {
    ref: 'CalculateRateRequest',
    description: 'The request to calculate an amount in a different currency.',
  },
)

export type CalculateRateRequest = Static<typeof CalculateRateRequestSchema>

export const CalculateRateResponseItemSchema = Type.Object(
  {
    appliedExchangeRate: Type.Optional(
      Type.Number({
        description:
          "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
      }),
    ),
    exchangeSide: Type.Optional(
      Type.String({
        description:
          'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
      }),
    ),
    sourceAmount: Type.Optional(AmountSchema),
    targetAmount: Type.Optional(AmountSchema),
    type: Type.Optional(
      Type.String({
        description:
          'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
      }),
    ),
  },
  {
    ref: 'CalculateRateResponseItem',
    description:
      'The response parameters returned when you calculate an amount in a different currency.',
  },
)

export type CalculateRateResponseItem = Static<typeof CalculateRateResponseItemSchema>

export const CalculateRateResponseSchema = Type.Object(
  {
    exchangeCalculations: Type.Optional(
      Type.Array(CalculateRateResponseItemSchema, {
        description:
          'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
      }),
    ),
  },
  {
    ref: 'CalculateRateResponse',
    description: 'The response returned when you calculate an amount in a different currency.',
  },
)

export type CalculateRateResponse = Static<typeof CalculateRateResponseSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

import { t } from 'elysia'

export const AmountSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const ExchangeSideSchema = t.UnionEnum(['buy', 'sell'], { default: undefined })

export const RateTypeSchema = t.UnionEnum(
  ['splitPayment', 'balanceConversion', 'transfer', 'splitRefund', 'mcpDirect'],
  { default: undefined },
)

export const CalculateRateRequestItemSchema = t.Object(
  {
    exchangeSide: ExchangeSideSchema,
    sourceAmount: AmountSchema,
    targetCurrency: t.String({
      description: 'The currency to which you want to convert the source amount.',
    }),
    type: RateTypeSchema,
  },
  {
    description: 'The request parameters required to calculate an amount in a different currency.',
  },
)

export const CalculateRateRequestSchema = t.Object(
  {
    exchangeCalculations: t.Array(CalculateRateRequestItemSchema, {
      minItems: 1,
      maxItems: 1000,
      description:
        'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
    }),
  },
  { description: 'The request to calculate an amount in a different currency.' },
)

export const CalculateRateResponseItemSchema = t.Object(
  {
    appliedExchangeRate: t.Optional(
      t.Number({
        description:
          "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
      }),
    ),
    exchangeSide: t.Optional(
      t.String({
        description:
          'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
      }),
    ),
    sourceAmount: t.Optional(AmountSchema),
    targetAmount: t.Optional(AmountSchema),
    type: t.Optional(
      t.String({
        description:
          'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
      }),
    ),
  },
  {
    description:
      'The response parameters returned when you calculate an amount in a different currency.',
  },
)

export const CalculateRateResponseSchema = t.Object(
  {
    exchangeCalculations: t.Optional(
      t.Array(CalculateRateResponseItemSchema, {
        description:
          'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
      }),
    ),
  },
  { description: 'The response returned when you calculate an amount in a different currency.' },
)

export const InvalidFieldSchema = t.Object({
  message: t.String({ description: 'Description of the validation error.' }),
  name: t.String({ description: 'The field that has an invalid value.' }),
  value: t.String({ description: 'The invalid value.' }),
})

export const DefaultErrorResponseEntitySchema = t.Object(
  {
    detail: t.Optional(
      t.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: t.Optional(t.String({ description: 'Unique business error code.' })),
    instance: t.Optional(
      t.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: t.Optional(
      t.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: t.Optional(t.String({ description: 'The unique reference for the request.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP status code.',
      }),
    ),
    title: t.Optional(
      t.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: t.Optional(
      t.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
    description: 'Standardized error response following RFC-7807 format',
  },
)

import { Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
}).annotate({ identifier: 'Amount' })

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const ExchangeSideSchema = Schema.Literals(['buy', 'sell']).annotate({
  identifier: 'ExchangeSide',
})

export type ExchangeSide = Schema.Schema.Type<typeof ExchangeSideSchema>

export const RateTypeSchema = Schema.Literals([
  'splitPayment',
  'balanceConversion',
  'transfer',
  'splitRefund',
  'mcpDirect',
]).annotate({ identifier: 'RateType' })

export type RateType = Schema.Schema.Type<typeof RateTypeSchema>

export const CalculateRateRequestItemSchema = Schema.Struct({
  exchangeSide: ExchangeSideSchema.annotate({
    description:
      'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
  }),
  sourceAmount: AmountSchema.annotate({
    description:
      'An object specifying the currency and value for which you want to perform an exchange calculation.',
  }),
  targetCurrency: Schema.String.annotate({
    description: 'The currency to which you want to convert the source amount.',
  }),
  type: RateTypeSchema.annotate({
    description:
      'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
  }),
})
  .annotate({
    description: 'The request parameters required to calculate an amount in a different currency.',
  })
  .annotate({ identifier: 'CalculateRateRequestItem' })

export type CalculateRateRequestItem = Schema.Schema.Type<typeof CalculateRateRequestItemSchema>

export const CalculateRateRequestSchema = Schema.Struct({
  exchangeCalculations: Schema.Array(CalculateRateRequestItemSchema)
    .check(Schema.isMinLength(1), Schema.isMaxLength(1000))
    .annotate({
      description:
        'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
    }),
})
  .annotate({ description: 'The request to calculate an amount in a different currency.' })
  .annotate({ identifier: 'CalculateRateRequest' })

export type CalculateRateRequest = Schema.Schema.Type<typeof CalculateRateRequestSchema>

export const CalculateRateResponseItemSchema = Schema.Struct({
  appliedExchangeRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
    }),
  ),
  exchangeSide: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
    }),
  ),
  sourceAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description: 'The currency of the amount you converted (the source amount).',
    }),
  ),
  targetAmount: Schema.optionalKey(
    AmountSchema.annotate({
      description:
        'An object specifying the currency and value to which you want to convert the source amount (the target amount).',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
    }),
  ),
})
  .annotate({
    description:
      'The response parameters returned when you calculate an amount in a different currency.',
  })
  .annotate({ identifier: 'CalculateRateResponseItem' })

export type CalculateRateResponseItem = Schema.Schema.Type<typeof CalculateRateResponseItemSchema>

export const CalculateRateResponseSchema = Schema.Struct({
  exchangeCalculations: Schema.optionalKey(
    Schema.Array(CalculateRateResponseItemSchema).annotate({
      description:
        'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
    }),
  ),
})
  .annotate({
    description: 'The response returned when you calculate an amount in a different currency.',
  })
  .annotate({ identifier: 'CalculateRateResponse' })

export type CalculateRateResponse = Schema.Schema.Type<typeof CalculateRateResponseSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
}).annotate({ identifier: 'InvalidField' })

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
})
  .annotate({
    description: 'Standardized error response following RFC-7807 format',
    jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .annotate({ identifier: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

import * as z from 'zod'

export const AmountSchema = z
  .object({
    currency: z
      .string()
      .meta({
        description:
          'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      }),
    value: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      }),
  })
  .meta({ ref: 'Amount' })

export type Amount = z.infer<typeof AmountSchema>

export const ExchangeSideSchema = z.enum(['buy', 'sell']).meta({ ref: 'ExchangeSide' })

export type ExchangeSide = z.infer<typeof ExchangeSideSchema>

export const RateTypeSchema = z
  .enum(['splitPayment', 'balanceConversion', 'transfer', 'splitRefund', 'mcpDirect'])
  .meta({ ref: 'RateType' })

export type RateType = z.infer<typeof RateTypeSchema>

export const CalculateRateRequestItemSchema = z
  .object({
    exchangeSide: ExchangeSideSchema.meta({
      description:
        'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
    }),
    sourceAmount: AmountSchema.meta({
      description:
        'An object specifying the currency and value for which you want to perform an exchange calculation.',
    }),
    targetCurrency: z
      .string()
      .meta({ description: 'The currency to which you want to convert the source amount.' }),
    type: RateTypeSchema.meta({
      description:
        'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
    }),
  })
  .meta({
    description: 'The request parameters required to calculate an amount in a different currency.',
  })
  .meta({ ref: 'CalculateRateRequestItem' })

export type CalculateRateRequestItem = z.infer<typeof CalculateRateRequestItemSchema>

export const CalculateRateRequestSchema = z
  .object({
    exchangeCalculations: z
      .array(CalculateRateRequestItemSchema)
      .min(1)
      .max(1000)
      .meta({
        description:
          'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
      }),
  })
  .meta({ description: 'The request to calculate an amount in a different currency.' })
  .meta({ ref: 'CalculateRateRequest' })

export type CalculateRateRequest = z.infer<typeof CalculateRateRequestSchema>

export const CalculateRateResponseItemSchema = z
  .object({
    appliedExchangeRate: z
      .number()
      .meta({
        description:
          "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
      })
      .exactOptional(),
    exchangeSide: z
      .string()
      .meta({
        description:
          'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
      })
      .exactOptional(),
    sourceAmount: AmountSchema.meta({
      description: 'The currency of the amount you converted (the source amount).',
    }).exactOptional(),
    targetAmount: AmountSchema.meta({
      description:
        'An object specifying the currency and value to which you want to convert the source amount (the target amount).',
    }).exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The response parameters returned when you calculate an amount in a different currency.',
  })
  .meta({ ref: 'CalculateRateResponseItem' })

export type CalculateRateResponseItem = z.infer<typeof CalculateRateResponseItemSchema>

export const CalculateRateResponseSchema = z
  .object({
    exchangeCalculations: z
      .array(CalculateRateResponseItemSchema)
      .meta({
        description:
          'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'The response returned when you calculate an amount in a different currency.',
  })
  .meta({ ref: 'CalculateRateResponse' })

export type CalculateRateResponse = z.infer<typeof CalculateRateResponseSchema>

export const InvalidFieldSchema = z
  .object({
    message: z.string().meta({ description: 'Description of the validation error.' }),
    name: z.string().meta({ description: 'The field that has an invalid value.' }),
    value: z.string().meta({ description: 'The invalid value.' }),
  })
  .meta({ ref: 'InvalidField' })

export type InvalidField = z.infer<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = z
  .object({
    detail: z
      .string()
      .meta({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      })
      .exactOptional(),
    errorCode: z.string().meta({ description: 'Unique business error code.' }).exactOptional(),
    instance: z
      .string()
      .meta({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      })
      .exactOptional(),
    invalidFields: z
      .array(InvalidFieldSchema)
      .meta({ description: 'Array of fields with validation errors when applicable.' })
      .exactOptional(),
    requestId: z
      .string()
      .meta({ description: 'The unique reference for the request.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP status code.' }).exactOptional(),
    title: z
      .string()
      .meta({ description: 'A short, human-readable summary of the problem type.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  })
  .meta({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

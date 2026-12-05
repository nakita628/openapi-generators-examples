import * as v from 'valibot'

export const AmountSchema = v.pipe(
  v.object({
    currency: v.pipe(
      v.string(),
      v.description(
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
      ),
    ),
    value: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
      ),
    ),
  }),
  v.metadata({ ref: 'Amount' }),
)

export type Amount = v.InferOutput<typeof AmountSchema>

export const ExchangeSideSchema = v.pipe(
  v.picklist(['buy', 'sell']),
  v.metadata({ ref: 'ExchangeSide' }),
)

export type ExchangeSide = v.InferOutput<typeof ExchangeSideSchema>

export const RateTypeSchema = v.pipe(
  v.picklist(['splitPayment', 'balanceConversion', 'transfer', 'splitRefund', 'mcpDirect']),
  v.metadata({ ref: 'RateType' }),
)

export type RateType = v.InferOutput<typeof RateTypeSchema>

export const CalculateRateRequestItemSchema = v.pipe(
  v.pipe(
    v.object({
      exchangeSide: v.pipe(
        ExchangeSideSchema,
        v.description(
          'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
        ),
      ),
      sourceAmount: v.pipe(
        AmountSchema,
        v.description(
          'An object specifying the currency and value for which you want to perform an exchange calculation.',
        ),
      ),
      targetCurrency: v.pipe(
        v.string(),
        v.description('The currency to which you want to convert the source amount.'),
      ),
      type: v.pipe(
        RateTypeSchema,
        v.description(
          'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
        ),
      ),
    }),
    v.description(
      'The request parameters required to calculate an amount in a different currency.',
    ),
  ),
  v.metadata({ ref: 'CalculateRateRequestItem' }),
)

export type CalculateRateRequestItem = v.InferOutput<typeof CalculateRateRequestItemSchema>

export const CalculateRateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      exchangeCalculations: v.pipe(
        v.pipe(v.array(CalculateRateRequestItemSchema), v.minLength(1), v.maxLength(1000)),
        v.description(
          'An array of objects, where each object defines a currency and value for which you want to perform an exchange calculation.',
        ),
      ),
    }),
    v.description('The request to calculate an amount in a different currency.'),
  ),
  v.metadata({ ref: 'CalculateRateRequest' }),
)

export type CalculateRateRequest = v.InferOutput<typeof CalculateRateRequestSchema>

export const CalculateRateResponseItemSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        appliedExchangeRate: v.pipe(
          v.number(),
          v.description(
            "The exchange rate to convert the source currency to the target currency. This includes Adyen's markup.",
          ),
        ),
        exchangeSide: v.pipe(
          v.string(),
          v.description(
            'The operation performed on the source amount. Possible values:\n* **buy**\n* **sell**',
          ),
        ),
        sourceAmount: v.pipe(
          AmountSchema,
          v.description('The currency of the amount you converted (the source amount).'),
        ),
        targetAmount: v.pipe(
          AmountSchema,
          v.description(
            'An object specifying the currency and value to which you want to convert the source amount (the target amount).',
          ),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'The type of transaction. Possible values:\n* **splitPayment**: for payments\n* **splitRefund**: for refunds',
          ),
        ),
      }),
    ),
    v.description(
      'The response parameters returned when you calculate an amount in a different currency.',
    ),
  ),
  v.metadata({ ref: 'CalculateRateResponseItem' }),
)

export type CalculateRateResponseItem = v.InferOutput<typeof CalculateRateResponseItemSchema>

export const CalculateRateResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        exchangeCalculations: v.pipe(
          v.array(CalculateRateResponseItemSchema),
          v.description(
            'An array of objects, where each object returns a currency and value for which you performed an exchange calculation. You can use the calculated amounts in your payment requests.',
          ),
        ),
      }),
    ),
    v.description('The response returned when you calculate an amount in a different currency.'),
  ),
  v.metadata({ ref: 'CalculateRateResponse' }),
)

export type CalculateRateResponse = v.InferOutput<typeof CalculateRateResponseSchema>

export const InvalidFieldSchema = v.pipe(
  v.object({
    message: v.pipe(v.string(), v.description('Description of the validation error.')),
    name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
    value: v.pipe(v.string(), v.description('The invalid value.')),
  }),
  v.metadata({ ref: 'InvalidField' }),
)

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        detail: v.pipe(
          v.string(),
          v.description('A human-readable explanation specific to this occurrence of the problem.'),
        ),
        errorCode: v.pipe(v.string(), v.description('Unique business error code.')),
        instance: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the specific occurrence of the problem if applicable.',
          ),
        ),
        invalidFields: v.pipe(
          v.array(InvalidFieldSchema),
          v.description('Array of fields with validation errors when applicable.'),
        ),
        requestId: v.pipe(v.string(), v.description('The unique reference for the request.')),
        status: v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The HTTP status code.'),
        ),
        title: v.pipe(
          v.string(),
          v.description('A short, human-readable summary of the problem type.'),
        ),
        type: v.pipe(
          v.string(),
          v.description(
            'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
          ),
        ),
      }),
    ),
    v.description('Standardized error response following RFC-7807 format'),
    v.metadata({ externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' } }),
  ),
  v.metadata({ ref: 'DefaultErrorResponseEntity' }),
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

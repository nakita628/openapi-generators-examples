import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const SubMerchantDataSchema = v.object({
  city: v.optional(v.pipe(v.string(), v.description('The city of the sub-merchant.'))),
  country: v.optional(v.pipe(v.string(), v.description('The country of the sub-merchant.'))),
  displayName: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The display name of the merchant.'),
  ),
  email: v.optional(
    v.pipe(v.pipe(v.string(), v.email()), v.description('The email of the sub-merchant.')),
  ),
  id: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description("The sub-merchant's ID.")),
  mcc: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The MCC of the sub-merchant.'),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('The name of the sub-merchant.'),
  ),
  phoneNumber: v.optional(
    v.pipe(v.string(), v.description('The phone number of the sub-merchant.')),
  ),
  postalCode: v.optional(v.pipe(v.string(), v.description('The postal code of the sub-merchant.'))),
  state: v.optional(v.pipe(v.string(), v.description('The state of the sub-merchant.'))),
  street: v.optional(v.pipe(v.string(), v.description('The street of the sub-merchant.'))),
  taxId: v.optional(v.pipe(v.string(), v.description('The tax ID of the sub-merchant.'))),
})

export type SubMerchantData = v.InferOutput<typeof SubMerchantDataSchema>

export const BoardingTokenRequestSchema = v.object({
  boardingRequestToken: v.pipe(v.string(), v.description('The boardingToken request token.')),
  subMerchantData: v.optional(
    v.pipe(SubMerchantDataSchema, v.description('Data of the sub-merchant.')),
  ),
})

export type BoardingTokenRequest = v.InferOutput<typeof BoardingTokenRequestSchema>

export const BoardingTokenResponseSchema = v.object({
  boardingToken: v.pipe(
    v.string(),
    v.description('The boarding token that allows the Payments App to board.'),
  ),
  installationId: v.pipe(
    v.string(),
    v.description('The unique identifier of the Payments App instance.'),
  ),
})

export type BoardingTokenResponse = v.InferOutput<typeof BoardingTokenResponseSchema>

export const InvalidFieldSchema = v.object({
  message: v.pipe(v.string(), v.description('Description of the validation error.')),
  name: v.pipe(v.string(), v.description('The field that has an invalid value.')),
  value: v.pipe(v.string(), v.description('The invalid value.')),
})

export type InvalidField = v.InferOutput<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = v.pipe(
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
)

export type DefaultErrorResponseEntity = v.InferOutput<typeof DefaultErrorResponseEntitySchema>

export const PaymentsAppDtoSchema = v.object({
  installationId: v.pipe(
    v.string(),
    v.description('The unique identifier of the Payments App instance.'),
  ),
  merchantAccountCode: v.pipe(
    v.string(),
    v.description('The account code associated with the Payments App instance.'),
  ),
  merchantStoreCode: v.optional(
    v.pipe(v.string(), v.description('The store code associated with the Payments App instance.')),
  ),
  status: v.pipe(v.string(), v.description('The status of the Payments App instance.')),
})

export type PaymentsAppDto = v.InferOutput<typeof PaymentsAppDtoSchema>

export const PaymentsAppResponseSchema = v.object({
  paymentsApps: v.pipe(v.array(PaymentsAppDtoSchema), v.description('List of Payments Apps.')),
})

export type PaymentsAppResponse = v.InferOutput<typeof PaymentsAppResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenHandler = defineHandler({
  param: v.object({ merchantId: v.pipe(v.string(), v.minCodePoints(1)) }),
  json: BoardingTokenRequestSchema,
  response: BoardingTokenResponseSchema,
})

export const getMerchantsMerchantIdPaymentsAppsHandler = defineHandler({
  param: v.object({ merchantId: v.pipe(v.string(), v.minCodePoints(1)) }),
  query: v.object({
    statuses: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: PaymentsAppResponseSchema,
})

export const postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeHandler = defineHandler({
  param: v.object({
    merchantId: v.pipe(v.string(), v.minCodePoints(1)),
    installationId: v.pipe(v.string(), v.minCodePoints(1)),
  }),
})

export const postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenHandler =
  defineHandler({
    param: v.object({
      merchantId: v.pipe(v.string(), v.minCodePoints(1)),
      storeId: v.pipe(v.string(), v.minCodePoints(1)),
    }),
    json: BoardingTokenRequestSchema,
    response: BoardingTokenResponseSchema,
  })

export const getMerchantsMerchantIdStoresStoreIdPaymentsAppsHandler = defineHandler({
  param: v.object({
    merchantId: v.pipe(v.string(), v.minCodePoints(1)),
    storeId: v.pipe(v.string(), v.minCodePoints(1)),
  }),
  query: v.object({
    statuses: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    offset: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      '0',
    ),
  }),
  response: PaymentsAppResponseSchema,
})

import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const SubMerchantDataSchema = z.object({
  city: z.string().meta({ description: 'The city of the sub-merchant.' }).exactOptional(),
  country: z.string().meta({ description: 'The country of the sub-merchant.' }).exactOptional(),
  displayName: z.string().min(1).meta({ description: 'The display name of the merchant.' }),
  email: z.email().meta({ description: 'The email of the sub-merchant.' }).exactOptional(),
  id: z.string().min(1).meta({ description: "The sub-merchant's ID." }),
  mcc: z.string().min(1).meta({ description: 'The MCC of the sub-merchant.' }),
  name: z.string().min(1).meta({ description: 'The name of the sub-merchant.' }),
  phoneNumber: z
    .string()
    .meta({ description: 'The phone number of the sub-merchant.' })
    .exactOptional(),
  postalCode: z
    .string()
    .meta({ description: 'The postal code of the sub-merchant.' })
    .exactOptional(),
  state: z.string().meta({ description: 'The state of the sub-merchant.' }).exactOptional(),
  street: z.string().meta({ description: 'The street of the sub-merchant.' }).exactOptional(),
  taxId: z.string().meta({ description: 'The tax ID of the sub-merchant.' }).exactOptional(),
})

export type SubMerchantData = z.infer<typeof SubMerchantDataSchema>

export const BoardingTokenRequestSchema = z.object({
  boardingRequestToken: z.string().meta({ description: 'The boardingToken request token.' }),
  subMerchantData: SubMerchantDataSchema.meta({
    description: 'Data of the sub-merchant.',
  }).exactOptional(),
})

export type BoardingTokenRequest = z.infer<typeof BoardingTokenRequestSchema>

export const BoardingTokenResponseSchema = z.object({
  boardingToken: z
    .string()
    .meta({ description: 'The boarding token that allows the Payments App to board.' }),
  installationId: z
    .string()
    .meta({ description: 'The unique identifier of the Payments App instance.' }),
})

export type BoardingTokenResponse = z.infer<typeof BoardingTokenResponseSchema>

export const InvalidFieldSchema = z.object({
  message: z.string().meta({ description: 'Description of the validation error.' }),
  name: z.string().meta({ description: 'The field that has an invalid value.' }),
  value: z.string().meta({ description: 'The invalid value.' }),
})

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

export type DefaultErrorResponseEntity = z.infer<typeof DefaultErrorResponseEntitySchema>

export const PaymentsAppDtoSchema = z.object({
  installationId: z
    .string()
    .meta({ description: 'The unique identifier of the Payments App instance.' }),
  merchantAccountCode: z
    .string()
    .meta({ description: 'The account code associated with the Payments App instance.' }),
  merchantStoreCode: z
    .string()
    .meta({ description: 'The store code associated with the Payments App instance.' })
    .exactOptional(),
  status: z.string().meta({ description: 'The status of the Payments App instance.' }),
})

export type PaymentsAppDto = z.infer<typeof PaymentsAppDtoSchema>

export const PaymentsAppResponseSchema = z.object({
  paymentsApps: z.array(PaymentsAppDtoSchema).meta({ description: 'List of Payments Apps.' }),
})

export type PaymentsAppResponse = z.infer<typeof PaymentsAppResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postMerchantsMerchantIdGeneratePaymentsAppBoardingTokenHandler = defineHandler({
  param: z.object({ merchantId: z.string().min(1) }),
  json: BoardingTokenRequestSchema,
  response: BoardingTokenResponseSchema,
})

export const getMerchantsMerchantIdPaymentsAppsHandler = defineHandler({
  param: z.object({ merchantId: z.string().min(1) }),
  query: z.object({
    statuses: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(100),
      )
      .default(10)
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: PaymentsAppResponseSchema,
})

export const postMerchantsMerchantIdPaymentsAppsInstallationIdRevokeHandler = defineHandler({
  param: z.object({ merchantId: z.string().min(1), installationId: z.string().min(1) }),
})

export const postMerchantsMerchantIdStoresStoreIdGeneratePaymentsAppBoardingTokenHandler =
  defineHandler({
    param: z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) }),
    json: BoardingTokenRequestSchema,
    response: BoardingTokenResponseSchema,
  })

export const getMerchantsMerchantIdStoresStoreIdPaymentsAppsHandler = defineHandler({
  param: z.object({ merchantId: z.string().min(1), storeId: z.string().min(1) }),
  query: z.object({
    statuses: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(100),
      )
      .default(10)
      .exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
  }),
  response: PaymentsAppResponseSchema,
})

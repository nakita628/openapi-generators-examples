import * as z from 'zod'

export const SubMerchantDataSchema = z
  .object({
    city: z
      .string()
      .meta({ description: "The city of the sub-merchant's address." })
      .exactOptional(),
    country: z
      .string()
      .meta({
        description:
          "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
      })
      .exactOptional(),
    displayName: z
      .string()
      .meta({
        description:
          'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
      }),
    email: z
      .string()
      .meta({
        description: 'The email address of the sub-merchant. Required for American Express.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'Your unique identifier of the sub-merchant.' }),
    mcc: z
      .string()
      .meta({
        description:
          "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
      }),
    name: z.string().meta({ description: 'The name of the sub-merchant.' }),
    phoneNumber: z
      .string()
      .meta({ description: 'The phone number of the sub-merchant. Required for American Express.' })
      .exactOptional(),
    postalCode: z
      .string()
      .meta({ description: "The postal code of the sub-merchant's address, without dashes." })
      .exactOptional(),
    state: z
      .string()
      .meta({
        description:
          "The state code of the sub-merchant's address, if applicable for the country or region.",
      })
      .exactOptional(),
    street: z
      .string()
      .meta({ description: "The street name and house number of the sub-merchant's address." })
      .exactOptional(),
    taxId: z
      .string()
      .meta({
        description:
          'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SubMerchantData' })

export type SubMerchantData = z.infer<typeof SubMerchantDataSchema>

export const CertificateLoadingRequestSchema = z
  .object({
    merchantAccount: z
      .string()
      .meta({ description: 'The unique identifier of your merchant account.' }),
    setupToken: z
      .string()
      .meta({
        description:
          'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
      }),
    store: z
      .string()
      .meta({
        description:
          'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
      })
      .exactOptional(),
    subMerchantData: SubMerchantDataSchema.meta({
      description:
        'The details of the sub-merchant that you want to process transactions for.Required if you are a registered payment facilitator. Do not include this parameter if you are not a payment facilitator.',
    }).exactOptional(),
  })
  .meta({ ref: 'CertificateLoadingRequest' })

export type CertificateLoadingRequest = z.infer<typeof CertificateLoadingRequestSchema>

export const CertificateLoadingResponseSchema = z
  .object({
    id: z
      .string()
      .meta({ description: 'The unique identifier of the communication session.' })
      .exactOptional(),
    installationId: z
      .string()
      .meta({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      })
      .exactOptional(),
    merchantAccount: z
      .string()
      .meta({ description: 'The unique identifier of your merchant account.' })
      .exactOptional(),
    sdkData: z
      .string()
      .meta({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      })
      .exactOptional(),
    store: z
      .string()
      .meta({ description: 'The reference of the store that the transactions are processed for.' })
      .exactOptional(),
  })
  .meta({ ref: 'CertificateLoadingResponse' })

export type CertificateLoadingResponse = z.infer<typeof CertificateLoadingResponseSchema>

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

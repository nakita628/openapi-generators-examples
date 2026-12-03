import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const SubMerchantDataSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: "The city of the sub-merchant's address." }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
    }),
  ),
  displayName: Schema.String.annotate({
    description:
      'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
  }),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The email address of the sub-merchant. Required for American Express.',
    }),
  ),
  id: Schema.String.annotate({ description: 'Your unique identifier of the sub-merchant.' }),
  mcc: Schema.String.annotate({
    description:
      "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
  }),
  name: Schema.String.annotate({ description: 'The name of the sub-merchant.' }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The phone number of the sub-merchant. Required for American Express.',
    }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal code of the sub-merchant's address, without dashes.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The state code of the sub-merchant's address, if applicable for the country or region.",
    }),
  ),
  street: Schema.optionalKey(
    Schema.String.annotate({
      description: "The street name and house number of the sub-merchant's address.",
    }),
  ),
  taxId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
    }),
  ),
})

export type SubMerchantData = Schema.Schema.Type<typeof SubMerchantDataSchema>

export const CertificateLoadingRequestSchema = Schema.Struct({
  merchantAccount: Schema.String.annotate({
    description: 'The unique identifier of your merchant account.',
  }),
  setupToken: Schema.String.annotate({
    description:
      'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
  }),
  store: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
    }),
  ),
  subMerchantData: Schema.optionalKey(
    SubMerchantDataSchema.annotate({
      description:
        'The details of the sub-merchant that you want to process transactions for.Required if you are a registered payment facilitator. Do not include this parameter if you are not a payment facilitator.',
    }),
  ),
})

export type CertificateLoadingRequest = Schema.Schema.Type<typeof CertificateLoadingRequestSchema>

export const CertificateLoadingResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of the communication session.' }),
  ),
  installationId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
    }),
  ),
  merchantAccount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique identifier of your merchant account.' }),
  ),
  sdkData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
    }),
  ),
  store: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The reference of the store that the transactions are processed for.',
    }),
  ),
})

export type CertificateLoadingResponse = Schema.Schema.Type<typeof CertificateLoadingResponseSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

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
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postAuthCertificateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-api-key': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CertificateLoadingRequestSchema),
  response: Schema.toStandardSchemaV1(CertificateLoadingResponseSchema),
})

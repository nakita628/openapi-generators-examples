import { Type, type Static } from 'typebox'

export const SubMerchantDataSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: "The city of the sub-merchant's address." })),
    country: Type.Optional(
      Type.String({
        description:
          "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
      }),
    ),
    displayName: Type.String({
      description:
        'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
    }),
    email: Type.Optional(
      Type.String({
        description: 'The email address of the sub-merchant. Required for American Express.',
      }),
    ),
    id: Type.String({ description: 'Your unique identifier of the sub-merchant.' }),
    mcc: Type.String({
      description:
        "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
    }),
    name: Type.String({ description: 'The name of the sub-merchant.' }),
    phoneNumber: Type.Optional(
      Type.String({
        description: 'The phone number of the sub-merchant. Required for American Express.',
      }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description: "The postal code of the sub-merchant's address, without dashes.",
      }),
    ),
    state: Type.Optional(
      Type.String({
        description:
          "The state code of the sub-merchant's address, if applicable for the country or region.",
      }),
    ),
    street: Type.Optional(
      Type.String({
        description: "The street name and house number of the sub-merchant's address.",
      }),
    ),
    taxId: Type.Optional(
      Type.String({
        description:
          'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
      }),
    ),
  },
  { ref: 'SubMerchantData' },
)

export type SubMerchantData = Static<typeof SubMerchantDataSchema>

export const CertificateLoadingRequestSchema = Type.Object(
  {
    merchantAccount: Type.String({
      description: 'The unique identifier of your merchant account.',
    }),
    setupToken: Type.String({
      description:
        'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
    }),
    store: Type.Optional(
      Type.String({
        description:
          'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
      }),
    ),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'CertificateLoadingRequest' },
)

export type CertificateLoadingRequest = Static<typeof CertificateLoadingRequestSchema>

export const CertificateLoadingResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'The unique identifier of the communication session.' }),
    ),
    installationId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      }),
    ),
    merchantAccount: Type.Optional(
      Type.String({ description: 'The unique identifier of your merchant account.' }),
    ),
    sdkData: Type.Optional(
      Type.String({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description: 'The reference of the store that the transactions are processed for.',
      }),
    ),
  },
  { ref: 'CertificateLoadingResponse' },
)

export type CertificateLoadingResponse = Static<typeof CertificateLoadingResponseSchema>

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
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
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

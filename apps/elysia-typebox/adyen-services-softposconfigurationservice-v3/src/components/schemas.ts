import { t } from 'elysia'

export const SubMerchantDataSchema = t.Object({
  city: t.Optional(t.String({ description: "The city of the sub-merchant's address." })),
  country: t.Optional(
    t.String({
      description:
        "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
    }),
  ),
  displayName: t.String({
    description:
      'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
  }),
  email: t.Optional(
    t.String({
      description: 'The email address of the sub-merchant. Required for American Express.',
    }),
  ),
  id: t.String({ description: 'Your unique identifier of the sub-merchant.' }),
  mcc: t.String({
    description:
      "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
  }),
  name: t.String({ description: 'The name of the sub-merchant.' }),
  phoneNumber: t.Optional(
    t.String({
      description: 'The phone number of the sub-merchant. Required for American Express.',
    }),
  ),
  postalCode: t.Optional(
    t.String({ description: "The postal code of the sub-merchant's address, without dashes." }),
  ),
  state: t.Optional(
    t.String({
      description:
        "The state code of the sub-merchant's address, if applicable for the country or region.",
    }),
  ),
  street: t.Optional(
    t.String({ description: "The street name and house number of the sub-merchant's address." }),
  ),
  taxId: t.Optional(
    t.String({
      description:
        'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
    }),
  ),
})

export const CertificateLoadingRequestSchema = t.Object({
  merchantAccount: t.String({ description: 'The unique identifier of your merchant account.' }),
  setupToken: t.String({
    description:
      'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
  }),
  store: t.Optional(
    t.String({
      description:
        'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
    }),
  ),
  subMerchantData: t.Optional(SubMerchantDataSchema),
})

export const CertificateLoadingResponseSchema = t.Object({
  id: t.Optional(t.String({ description: 'The unique identifier of the communication session.' })),
  installationId: t.Optional(
    t.String({
      description:
        'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
    }),
  ),
  merchantAccount: t.Optional(
    t.String({ description: 'The unique identifier of your merchant account.' }),
  ),
  sdkData: t.Optional(
    t.String({
      description:
        'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
    }),
  ),
  store: t.Optional(
    t.String({
      description: 'The reference of the store that the transactions are processed for.',
    }),
  ),
})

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

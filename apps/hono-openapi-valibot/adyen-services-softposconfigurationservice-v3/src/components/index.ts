import * as v from 'valibot'

export const SubMerchantDataSchema = v.pipe(
  v.object({
    city: v.optional(v.pipe(v.string(), v.description("The city of the sub-merchant's address."))),
    country: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
        ),
      ),
    ),
    displayName: v.pipe(
      v.string(),
      v.description(
        'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
      ),
    ),
    email: v.optional(
      v.pipe(
        v.string(),
        v.description('The email address of the sub-merchant. Required for American Express.'),
      ),
    ),
    id: v.pipe(v.string(), v.description('Your unique identifier of the sub-merchant.')),
    mcc: v.pipe(
      v.string(),
      v.description(
        "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the sub-merchant.')),
    phoneNumber: v.optional(
      v.pipe(
        v.string(),
        v.description('The phone number of the sub-merchant. Required for American Express.'),
      ),
    ),
    postalCode: v.optional(
      v.pipe(
        v.string(),
        v.description("The postal code of the sub-merchant's address, without dashes."),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The state code of the sub-merchant's address, if applicable for the country or region.",
        ),
      ),
    ),
    street: v.optional(
      v.pipe(
        v.string(),
        v.description("The street name and house number of the sub-merchant's address."),
      ),
    ),
    taxId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'SubMerchantData' }),
)

export type SubMerchantData = v.InferOutput<typeof SubMerchantDataSchema>

export const CertificateLoadingRequestSchema = v.pipe(
  v.object({
    merchantAccount: v.pipe(
      v.string(),
      v.description('The unique identifier of your merchant account.'),
    ),
    setupToken: v.pipe(
      v.string(),
      v.description(
        'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
      ),
    ),
    store: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
        ),
      ),
    ),
    subMerchantData: v.optional(
      v.pipe(
        SubMerchantDataSchema,
        v.description(
          'The details of the sub-merchant that you want to process transactions for.Required if you are a registered payment facilitator. Do not include this parameter if you are not a payment facilitator.',
        ),
      ),
    ),
  }),
  v.metadata({ ref: 'CertificateLoadingRequest' }),
)

export type CertificateLoadingRequest = v.InferOutput<typeof CertificateLoadingRequestSchema>

export const CertificateLoadingResponseSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('The unique identifier of the communication session.')),
      installationId: v.pipe(
        v.string(),
        v.description(
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
        ),
      ),
      merchantAccount: v.pipe(
        v.string(),
        v.description('The unique identifier of your merchant account.'),
      ),
      sdkData: v.pipe(
        v.string(),
        v.description(
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
        ),
      ),
      store: v.pipe(
        v.string(),
        v.description('The reference of the store that the transactions are processed for.'),
      ),
    }),
  ),
  v.metadata({ ref: 'CertificateLoadingResponse' }),
)

export type CertificateLoadingResponse = v.InferOutput<typeof CertificateLoadingResponseSchema>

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

import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const SubMerchantDataSchema = type({
  'city?': type('string').describe("The city of the sub-merchant's address."),
  'country?': type('string').describe(
    "The country/region of the sub-merchant's address, specified as the three-letter country code in [ISO 3166-1 alpha-3](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-3) format.",
  ),
  displayName: type('string').describe(
    'The name of the sub-merchant as it should appear on the display of the mobile device during transactions.',
  ),
  'email?': type('string').describe(
    'The email address of the sub-merchant. Required for American Express.',
  ),
  id: type('string').describe('Your unique identifier of the sub-merchant.'),
  mcc: type('string').describe(
    "The sub-merchant's four-digit Merchant Category Code (MCC). This parameter is used to correctly route the transaction.",
  ),
  name: type('string').describe('The name of the sub-merchant.'),
  'phoneNumber?': type('string').describe(
    'The phone number of the sub-merchant. Required for American Express.',
  ),
  'postalCode?': type('string').describe(
    "The postal code of the sub-merchant's address, without dashes.",
  ),
  'state?': type('string').describe(
    "The state code of the sub-merchant's address, if applicable for the country or region.",
  ),
  'street?': type('string').describe(
    "The street name and house number of the sub-merchant's address.",
  ),
  'taxId?': type('string').describe(
    'The tax ID of the sub-merchant. Required only in Brazil and for Cartes Bancaires in France.\nFor Brazil, this is the 11-digit CPF or 14-digit CNPJ.\nFor France, this is the SIRET, with a maximum of 14 digits.',
  ),
})

export type SubMerchantData = typeof SubMerchantDataSchema.infer

export const CertificateLoadingRequestSchema = type({
  merchantAccount: type('string').describe('The unique identifier of your merchant account.'),
  setupToken: type('string').describe(
    'The setup token provided by the SDK in a Mobile solution for in-person payments. \n- When using the Android SDK, obtain the token through the `MerchantAuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
  ),
  'store?': type('string').describe(
    'The reference of the store that you want to process transactions for. Do not include this parameter if your account structure uses merchant accounts as stores, or if you are a registered payment facilitator.',
  ),
  'subMerchantData?': SubMerchantDataSchema.describe(
    'The details of the sub-merchant that you want to process transactions for.Required if you are a registered payment facilitator. Do not include this parameter if you are not a payment facilitator.',
  ),
})

export type CertificateLoadingRequest = typeof CertificateLoadingRequestSchema.infer

export const CertificateLoadingResponseSchema = type({
  'id?': type('string').describe('The unique identifier of the communication session.'),
  'installationId?': type('string').describe(
    'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
  ),
  'merchantAccount?': type('string').describe('The unique identifier of your merchant account.'),
  'sdkData?': type('string').describe(
    'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
  ),
  'store?': type('string').describe(
    'The reference of the store that the transactions are processed for.',
  ),
})

export type CertificateLoadingResponse = typeof CertificateLoadingResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
})

export type InvalidField = typeof InvalidFieldSchema.infer

export const DefaultErrorResponseEntitySchema = type({
  'detail?': type('string').describe(
    'A human-readable explanation specific to this occurrence of the problem.',
  ),
  'errorCode?': type('string').describe('Unique business error code.'),
  'instance?': type('string').describe(
    'A URI that identifies the specific occurrence of the problem if applicable.',
  ),
  'invalidFields?': type(InvalidFieldSchema)
    .array()
    .describe('Array of fields with validation errors when applicable.'),
  'requestId?': type('string').describe('The unique reference for the request.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP status code.',
  ),
  'title?': type('string').describe('A short, human-readable summary of the problem type.'),
  'type?': type('string').describe(
    'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
  ),
}).describe('Standardized error response following RFC-7807 format')

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const postAuthCertificateHandler = defineHandler({
  header: { '~standard': type({ 'x-api-key?': 'string' })['~standard'] },
  json: { '~standard': CertificateLoadingRequestSchema['~standard'] },
  response: { '~standard': CertificateLoadingResponseSchema['~standard'] },
})

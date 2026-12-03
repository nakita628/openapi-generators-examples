import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const SubMerchantDataSchema = type({
  'city?': type('string').describe('The city of the sub-merchant.'),
  'country?': type('string').describe('The country of the sub-merchant.'),
  displayName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The display name of the merchant.'),
  'email?': type('string.email').describe('The email of the sub-merchant.'),
  id: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe("The sub-merchant's ID."),
  mcc: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The MCC of the sub-merchant.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('The name of the sub-merchant.'),
  'phoneNumber?': type('string').describe('The phone number of the sub-merchant.'),
  'postalCode?': type('string').describe('The postal code of the sub-merchant.'),
  'state?': type('string').describe('The state of the sub-merchant.'),
  'street?': type('string').describe('The street of the sub-merchant.'),
  'taxId?': type('string').describe('The tax ID of the sub-merchant.'),
}).configure({ ref: 'SubMerchantData' })

export type SubMerchantData = typeof SubMerchantDataSchema.infer

export const BoardingTokenRequestSchema = type({
  boardingRequestToken: type('string').describe('The boardingToken request token.'),
  'subMerchantData?': SubMerchantDataSchema.describe('Data of the sub-merchant.'),
}).configure({ ref: 'BoardingTokenRequest' })

export type BoardingTokenRequest = typeof BoardingTokenRequestSchema.infer

export const BoardingTokenResponseSchema = type({
  boardingToken: type('string').describe(
    'The boarding token that allows the Payments App to board.',
  ),
  installationId: type('string').describe('The unique identifier of the Payments App instance.'),
}).configure({ ref: 'BoardingTokenResponse' })

export type BoardingTokenResponse = typeof BoardingTokenResponseSchema.infer

export const InvalidFieldSchema = type({
  message: type('string').describe('Description of the validation error.'),
  name: type('string').describe('The field that has an invalid value.'),
  value: type('string').describe('The invalid value.'),
}).configure({ ref: 'InvalidField' })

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
})
  .describe('Standardized error response following RFC-7807 format')
  .configure({ ref: 'DefaultErrorResponseEntity' })

export type DefaultErrorResponseEntity = typeof DefaultErrorResponseEntitySchema.infer

export const PaymentsAppDtoSchema = type({
  installationId: type('string').describe('The unique identifier of the Payments App instance.'),
  merchantAccountCode: type('string').describe(
    'The account code associated with the Payments App instance.',
  ),
  'merchantStoreCode?': type('string').describe(
    'The store code associated with the Payments App instance.',
  ),
  status: type('string').describe('The status of the Payments App instance.'),
}).configure({ ref: 'PaymentsAppDto' })

export type PaymentsAppDto = typeof PaymentsAppDtoSchema.infer

export const PaymentsAppResponseSchema = type({
  paymentsApps: type(PaymentsAppDtoSchema).array().describe('List of Payments Apps.'),
}).configure({ ref: 'PaymentsAppResponse' })

export type PaymentsAppResponse = typeof PaymentsAppResponseSchema.infer

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

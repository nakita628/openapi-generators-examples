import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AvsAddressSchema = type({
  streetAddress: type('string').describe(
    'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
  ),
  'zip?': type('string').describe('The zip or post code of the address.\n\nExample: CA 95014'),
}).configure({ ref: 'AvsAddress' })

export type AvsAddress = typeof AvsAddressSchema.infer

export const TestCardRangeSchema = type({
  'address?': AvsAddressSchema.describe(
    'Contains the billing address of the card holder. The address details need to be AVS-compliant, which means that you need to provide at least street address.',
  ),
  cardHolderName: type('string').describe(
    'The name of the card holder, as it appears on the card, for the test card range.',
  ),
  'cvc?': type('string').describe('The test card range security code.\n\nExample: 123'),
  expiryMonth: type(
    "'APRIL' | 'AUGUST' | 'DECEMBER' | 'FEBRUARY' | 'JANUARY' | 'JULY' | 'JUNE' | 'MARCH' | 'MAY' | 'NOVEMBER' | 'OCTOBER' | 'SEPTEMBER'",
  ).describe(
    'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
  ),
  expiryYear: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Expiry year for the test card range.\n\nExample: 2020',
  ),
  rangeEnd: type('string').describe(
    'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
  ),
  rangeStart: type('string').describe(
    'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
  ),
  'threeDDirectoryServerResponse?': type("'N' | 'U' | 'Y'").describe(
    '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
  ),
  'threeDPassword?': type('string').describe('The password used for 3D Secure authentication.'),
  'threeDUsername?': type('string').describe('The username used for 3D Secure authentication.'),
}).configure({ ref: 'TestCardRange' })

export type TestCardRange = typeof TestCardRangeSchema.infer

export const CreateTestCardRangesRequestSchema = type({
  accountCode: type('string').describe(
    'The code of the account, for which the test card ranges should be created.',
  ),
  accountTypeCode: type('string').describe(
    'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
  ),
  testCardRanges: type(TestCardRangeSchema)
    .array()
    .describe('A list of test card ranges to create.'),
}).configure({ ref: 'CreateTestCardRangesRequest' })

export type CreateTestCardRangesRequest = typeof CreateTestCardRangesRequestSchema.infer

export const TestCardRangeCreationResultSchema = type({
  cardNumberRangeEnd: type('string').describe(
    'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
  ),
  cardNumberRangeStart: type('string').describe(
    'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
  ),
  creationResultCode: type("'ALREADY_EXISTS' | 'CREATED' | 'ERROR'").describe(
    'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
  ),
  'message?': type('string').describe('An optional information message about the result.'),
}).configure({ ref: 'TestCardRangeCreationResult' })

export type TestCardRangeCreationResult = typeof TestCardRangeCreationResultSchema.infer

export const CreateTestCardRangesResultSchema = type({
  rangeCreationResults: type(TestCardRangeCreationResultSchema)
    .array()
    .describe('The results of the test card creation.'),
}).configure({ ref: 'CreateTestCardRangesResult' })

export type CreateTestCardRangesResult = typeof CreateTestCardRangesResultSchema.infer

export const ServiceErrorSchema = type({
  'errorCode?': type('string').describe('The error code mapped to the error message.'),
  'errorType?': type('string').describe('The category of the error.'),
  'message?': type('string').describe('A short explanation of the issue.'),
  'pspReference?': type('string').describe('The PSP reference of the payment.'),
  'status?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The HTTP response status.',
  ),
}).configure({ ref: 'ServiceError' })

export type ServiceError = typeof ServiceErrorSchema.infer

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

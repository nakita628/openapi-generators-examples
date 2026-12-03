import { Schema } from 'effect'

export const AvsAddressSchema = Schema.Struct({
  streetAddress: Schema.String.annotate({
    description:
      'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
  }),
  zip: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The zip or post code of the address.\n\nExample: CA 95014',
    }),
  ),
}).annotate({ identifier: 'AvsAddress' })

export type AvsAddress = Schema.Schema.Type<typeof AvsAddressSchema>

export const TestCardRangeSchema = Schema.Struct({
  address: Schema.optionalKey(
    AvsAddressSchema.annotate({
      description:
        'Contains the billing address of the card holder. The address details need to be AVS-compliant, which means that you need to provide at least street address.',
    }),
  ),
  cardHolderName: Schema.String.annotate({
    description: 'The name of the card holder, as it appears on the card, for the test card range.',
  }),
  cvc: Schema.optionalKey(
    Schema.String.annotate({ description: 'The test card range security code.\n\nExample: 123' }),
  ),
  expiryMonth: Schema.Literals([
    'APRIL',
    'AUGUST',
    'DECEMBER',
    'FEBRUARY',
    'JANUARY',
    'JULY',
    'JUNE',
    'MARCH',
    'MAY',
    'NOVEMBER',
    'OCTOBER',
    'SEPTEMBER',
  ]).annotate({
    description:
      'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
  }),
  expiryYear: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'Expiry year for the test card range.\n\nExample: 2020',
  }),
  rangeEnd: Schema.String.annotate({
    description:
      'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
  }),
  rangeStart: Schema.String.annotate({
    description:
      'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
  }),
  threeDDirectoryServerResponse: Schema.optionalKey(
    Schema.Literals(['N', 'U', 'Y']).annotate({
      description:
        '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
    }),
  ),
  threeDPassword: Schema.optionalKey(
    Schema.String.annotate({ description: 'The password used for 3D Secure authentication.' }),
  ),
  threeDUsername: Schema.optionalKey(
    Schema.String.annotate({ description: 'The username used for 3D Secure authentication.' }),
  ),
}).annotate({ identifier: 'TestCardRange' })

export type TestCardRange = Schema.Schema.Type<typeof TestCardRangeSchema>

export const CreateTestCardRangesRequestSchema = Schema.Struct({
  accountCode: Schema.String.annotate({
    description: 'The code of the account, for which the test card ranges should be created.',
  }),
  accountTypeCode: Schema.String.annotate({
    description:
      'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
  }),
  testCardRanges: Schema.Array(TestCardRangeSchema).annotate({
    description: 'A list of test card ranges to create.',
  }),
}).annotate({ identifier: 'CreateTestCardRangesRequest' })

export type CreateTestCardRangesRequest = Schema.Schema.Type<
  typeof CreateTestCardRangesRequestSchema
>

export const TestCardRangeCreationResultSchema = Schema.Struct({
  cardNumberRangeEnd: Schema.String.annotate({
    description:
      'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
  }),
  cardNumberRangeStart: Schema.String.annotate({
    description:
      'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
  }),
  creationResultCode: Schema.Literals(['ALREADY_EXISTS', 'CREATED', 'ERROR']).annotate({
    description:
      'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'An optional information message about the result.' }),
  ),
}).annotate({ identifier: 'TestCardRangeCreationResult' })

export type TestCardRangeCreationResult = Schema.Schema.Type<
  typeof TestCardRangeCreationResultSchema
>

export const CreateTestCardRangesResultSchema = Schema.Struct({
  rangeCreationResults: Schema.Array(TestCardRangeCreationResultSchema).annotate({
    description: 'The results of the test card creation.',
  }),
}).annotate({ identifier: 'CreateTestCardRangesResult' })

export type CreateTestCardRangesResult = Schema.Schema.Type<typeof CreateTestCardRangesResultSchema>

export const ServiceErrorSchema = Schema.Struct({
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
  ),
  errorType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The category of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short explanation of the issue.' }),
  ),
  pspReference: Schema.optionalKey(
    Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
  ),
}).annotate({ identifier: 'ServiceError' })

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

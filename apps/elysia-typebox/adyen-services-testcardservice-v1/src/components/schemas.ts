import { t } from 'elysia'

export const AvsAddressSchema = t.Object({
  streetAddress: t.String({
    description:
      'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
  }),
  zip: t.Optional(
    t.String({ description: 'The zip or post code of the address.\n\nExample: CA 95014' }),
  ),
})

export const TestCardRangeSchema = t.Object({
  address: t.Optional(AvsAddressSchema),
  cardHolderName: t.String({
    description: 'The name of the card holder, as it appears on the card, for the test card range.',
  }),
  cvc: t.Optional(t.String({ description: 'The test card range security code.\n\nExample: 123' })),
  expiryMonth: t.UnionEnum(
    [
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
    ],
    {
      description:
        'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
      default: undefined,
    },
  ),
  expiryYear: t.Integer({
    format: 'int32',
    minimum: -2147483648,
    maximum: 2147483647,
    description: 'Expiry year for the test card range.\n\nExample: 2020',
  }),
  rangeEnd: t.String({
    description:
      'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
  }),
  rangeStart: t.String({
    description:
      'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
  }),
  threeDDirectoryServerResponse: t.Optional(
    t.UnionEnum(['N', 'U', 'Y'], {
      description:
        '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
      default: undefined,
    }),
  ),
  threeDPassword: t.Optional(
    t.String({ description: 'The password used for 3D Secure authentication.' }),
  ),
  threeDUsername: t.Optional(
    t.String({ description: 'The username used for 3D Secure authentication.' }),
  ),
})

export const CreateTestCardRangesRequestSchema = t.Object({
  accountCode: t.String({
    description: 'The code of the account, for which the test card ranges should be created.',
  }),
  accountTypeCode: t.String({
    description:
      'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
  }),
  testCardRanges: t.Array(TestCardRangeSchema, {
    description: 'A list of test card ranges to create.',
  }),
})

export const TestCardRangeCreationResultSchema = t.Object({
  cardNumberRangeEnd: t.String({
    description:
      'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
  }),
  cardNumberRangeStart: t.String({
    description:
      'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
  }),
  creationResultCode: t.UnionEnum(['ALREADY_EXISTS', 'CREATED', 'ERROR'], {
    description:
      'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
    default: undefined,
  }),
  message: t.Optional(
    t.String({ description: 'An optional information message about the result.' }),
  ),
})

export const CreateTestCardRangesResultSchema = t.Object({
  rangeCreationResults: t.Array(TestCardRangeCreationResultSchema, {
    description: 'The results of the test card creation.',
  }),
})

export const ServiceErrorSchema = t.Object({
  errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
  errorType: t.Optional(t.String({ description: 'The category of the error.' })),
  message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
  pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
  status: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The HTTP response status.',
    }),
  ),
})

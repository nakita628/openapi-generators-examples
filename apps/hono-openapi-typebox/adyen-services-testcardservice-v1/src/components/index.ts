import { Type, type Static } from 'typebox'

export const AvsAddressSchema = Type.Object(
  {
    streetAddress: Type.String({
      description:
        'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
    }),
    zip: Type.Optional(
      Type.String({ description: 'The zip or post code of the address.\n\nExample: CA 95014' }),
    ),
  },
  { ref: 'AvsAddress' },
)

export type AvsAddress = Static<typeof AvsAddressSchema>

export const TestCardRangeSchema = Type.Object(
  {
    address: Type.Optional(AvsAddressSchema),
    cardHolderName: Type.String({
      description:
        'The name of the card holder, as it appears on the card, for the test card range.',
    }),
    cvc: Type.Optional(
      Type.String({ description: 'The test card range security code.\n\nExample: 123' }),
    ),
    expiryMonth: Type.Union(
      [
        Type.Literal('APRIL'),
        Type.Literal('AUGUST'),
        Type.Literal('DECEMBER'),
        Type.Literal('FEBRUARY'),
        Type.Literal('JANUARY'),
        Type.Literal('JULY'),
        Type.Literal('JUNE'),
        Type.Literal('MARCH'),
        Type.Literal('MAY'),
        Type.Literal('NOVEMBER'),
        Type.Literal('OCTOBER'),
        Type.Literal('SEPTEMBER'),
      ],
      {
        description:
          'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
      },
    ),
    expiryYear: Type.Integer({
      description: 'Expiry year for the test card range.\n\nExample: 2020',
    }),
    rangeEnd: Type.String({
      description:
        'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
    }),
    rangeStart: Type.String({
      description:
        'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
    }),
    threeDDirectoryServerResponse: Type.Optional(
      Type.Union([Type.Literal('N'), Type.Literal('U'), Type.Literal('Y')], {
        description:
          '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
      }),
    ),
    threeDPassword: Type.Optional(
      Type.String({ description: 'The password used for 3D Secure authentication.' }),
    ),
    threeDUsername: Type.Optional(
      Type.String({ description: 'The username used for 3D Secure authentication.' }),
    ),
  },
  { ref: 'TestCardRange' },
)

export type TestCardRange = Static<typeof TestCardRangeSchema>

export const CreateTestCardRangesRequestSchema = Type.Object(
  {
    accountCode: Type.String({
      description: 'The code of the account, for which the test card ranges should be created.',
    }),
    accountTypeCode: Type.String({
      description:
        'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
    }),
    testCardRanges: Type.Array(TestCardRangeSchema, {
      description: 'A list of test card ranges to create.',
    }),
  },
  { ref: 'CreateTestCardRangesRequest' },
)

export type CreateTestCardRangesRequest = Static<typeof CreateTestCardRangesRequestSchema>

export const TestCardRangeCreationResultSchema = Type.Object(
  {
    cardNumberRangeEnd: Type.String({
      description:
        'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
    }),
    cardNumberRangeStart: Type.String({
      description:
        'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
    }),
    creationResultCode: Type.Union(
      [Type.Literal('ALREADY_EXISTS'), Type.Literal('CREATED'), Type.Literal('ERROR')],
      {
        description:
          'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
      },
    ),
    message: Type.Optional(
      Type.String({ description: 'An optional information message about the result.' }),
    ),
  },
  { ref: 'TestCardRangeCreationResult' },
)

export type TestCardRangeCreationResult = Static<typeof TestCardRangeCreationResultSchema>

export const CreateTestCardRangesResultSchema = Type.Object(
  {
    rangeCreationResults: Type.Array(TestCardRangeCreationResultSchema, {
      description: 'The results of the test card creation.',
    }),
  },
  { ref: 'CreateTestCardRangesResult' },
)

export type CreateTestCardRangesResult = Static<typeof CreateTestCardRangesResultSchema>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError' },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

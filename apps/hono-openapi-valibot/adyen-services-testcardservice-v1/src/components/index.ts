import * as v from 'valibot'

export const AvsAddressSchema = v.pipe(
  v.object({
    streetAddress: v.pipe(
      v.string(),
      v.description(
        'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
      ),
    ),
    zip: v.optional(
      v.pipe(
        v.string(),
        v.description('The zip or post code of the address.\n\nExample: CA 95014'),
      ),
    ),
  }),
  v.metadata({ ref: 'AvsAddress' }),
)

export type AvsAddress = v.InferOutput<typeof AvsAddressSchema>

export const TestCardRangeSchema = v.pipe(
  v.object({
    address: v.optional(
      v.pipe(
        AvsAddressSchema,
        v.description(
          'Contains the billing address of the card holder. The address details need to be AVS-compliant, which means that you need to provide at least street address.',
        ),
      ),
    ),
    cardHolderName: v.pipe(
      v.string(),
      v.description(
        'The name of the card holder, as it appears on the card, for the test card range.',
      ),
    ),
    cvc: v.optional(
      v.pipe(v.string(), v.description('The test card range security code.\n\nExample: 123')),
    ),
    expiryMonth: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
      ),
    ),
    expiryYear: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Expiry year for the test card range.\n\nExample: 2020'),
    ),
    rangeEnd: v.pipe(
      v.string(),
      v.description(
        'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
      ),
    ),
    rangeStart: v.pipe(
      v.string(),
      v.description(
        'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
      ),
    ),
    threeDDirectoryServerResponse: v.optional(
      v.pipe(
        v.picklist(['N', 'U', 'Y']),
        v.description(
          '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
        ),
      ),
    ),
    threeDPassword: v.optional(
      v.pipe(v.string(), v.description('The password used for 3D Secure authentication.')),
    ),
    threeDUsername: v.optional(
      v.pipe(v.string(), v.description('The username used for 3D Secure authentication.')),
    ),
  }),
  v.metadata({ ref: 'TestCardRange' }),
)

export type TestCardRange = v.InferOutput<typeof TestCardRangeSchema>

export const CreateTestCardRangesRequestSchema = v.pipe(
  v.object({
    accountCode: v.pipe(
      v.string(),
      v.description('The code of the account, for which the test card ranges should be created.'),
    ),
    accountTypeCode: v.pipe(
      v.string(),
      v.description(
        'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
      ),
    ),
    testCardRanges: v.pipe(
      v.array(TestCardRangeSchema),
      v.description('A list of test card ranges to create.'),
    ),
  }),
  v.metadata({ ref: 'CreateTestCardRangesRequest' }),
)

export type CreateTestCardRangesRequest = v.InferOutput<typeof CreateTestCardRangesRequestSchema>

export const TestCardRangeCreationResultSchema = v.pipe(
  v.object({
    cardNumberRangeEnd: v.pipe(
      v.string(),
      v.description(
        'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
      ),
    ),
    cardNumberRangeStart: v.pipe(
      v.string(),
      v.description(
        'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
      ),
    ),
    creationResultCode: v.pipe(
      v.picklist(['ALREADY_EXISTS', 'CREATED', 'ERROR']),
      v.description(
        'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
      ),
    ),
    message: v.optional(
      v.pipe(v.string(), v.description('An optional information message about the result.')),
    ),
  }),
  v.metadata({ ref: 'TestCardRangeCreationResult' }),
)

export type TestCardRangeCreationResult = v.InferOutput<typeof TestCardRangeCreationResultSchema>

export const CreateTestCardRangesResultSchema = v.pipe(
  v.object({
    rangeCreationResults: v.pipe(
      v.array(TestCardRangeCreationResultSchema),
      v.description('The results of the test card creation.'),
    ),
  }),
  v.metadata({ ref: 'CreateTestCardRangesResult' }),
)

export type CreateTestCardRangesResult = v.InferOutput<typeof CreateTestCardRangesResultSchema>

export const ServiceErrorSchema = v.pipe(
  v.partial(
    v.object({
      errorCode: v.pipe(v.string(), v.description('The error code mapped to the error message.')),
      errorType: v.pipe(v.string(), v.description('The category of the error.')),
      message: v.pipe(v.string(), v.description('A short explanation of the issue.')),
      pspReference: v.pipe(v.string(), v.description('The PSP reference of the payment.')),
      status: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The HTTP response status.'),
      ),
    }),
  ),
  v.metadata({ ref: 'ServiceError' }),
)

export type ServiceError = v.InferOutput<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

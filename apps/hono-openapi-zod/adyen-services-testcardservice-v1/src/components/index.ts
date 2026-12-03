import * as z from 'zod'

export const AvsAddressSchema = z
  .object({
    streetAddress: z
      .string()
      .meta({
        description:
          'The street and house number of the address.\n\nExample: 1 Infinite Loop, Cupertino.',
      }),
    zip: z
      .string()
      .meta({ description: 'The zip or post code of the address.\n\nExample: CA 95014' })
      .exactOptional(),
  })
  .meta({ ref: 'AvsAddress' })

export type AvsAddress = z.infer<typeof AvsAddressSchema>

export const TestCardRangeSchema = z
  .object({
    address: AvsAddressSchema.meta({
      description:
        'Contains the billing address of the card holder. The address details need to be AVS-compliant, which means that you need to provide at least street address.',
    }).exactOptional(),
    cardHolderName: z
      .string()
      .meta({
        description:
          'The name of the card holder, as it appears on the card, for the test card range.',
      }),
    cvc: z
      .string()
      .meta({ description: 'The test card range security code.\n\nExample: 123' })
      .exactOptional(),
    expiryMonth: z
      .enum([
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
      ])
      .meta({
        description:
          'Expiry month for the test card range.\n\nAllowed values:\n* JANUARY\n* FEBRUARY\n* MARCH\n* APRIL\n* MAY\n* JUNE\n* JULY\n* AUGUST\n* SEPTEMBER\n* OCTOBER\n* NOVEMBER\n* DECEMBER',
      }),
    expiryYear: z
      .int32()
      .meta({ description: 'Expiry year for the test card range.\n\nExample: 2020' }),
    rangeEnd: z
      .string()
      .meta({
        description:
          'The last test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 4321',
      }),
    rangeStart: z
      .string()
      .meta({
        description:
          'The first test card number in the test card range (inclusive):\n\n* Min 6, max 19 digits\n* BIN compliant\nExample: 5432 1234 1234 1234',
      }),
    threeDDirectoryServerResponse: z
      .enum(['N', 'U', 'Y'])
      .meta({
        description:
          '3D Secure server response. It notifies whether the specified card holder is enrolled in a 3D Secure service. Possible values:\n\n* Y (Authentication available)\n* N (Card holder not enrolled/not participating)\n* U (Unable to authenticate)',
      })
      .exactOptional(),
    threeDPassword: z
      .string()
      .meta({ description: 'The password used for 3D Secure authentication.' })
      .exactOptional(),
    threeDUsername: z
      .string()
      .meta({ description: 'The username used for 3D Secure authentication.' })
      .exactOptional(),
  })
  .meta({ ref: 'TestCardRange' })

export type TestCardRange = z.infer<typeof TestCardRangeSchema>

export const CreateTestCardRangesRequestSchema = z
  .object({
    accountCode: z
      .string()
      .meta({
        description: 'The code of the account, for which the test card ranges should be created.',
      }),
    accountTypeCode: z
      .string()
      .meta({
        description:
          'The type of the account, for which the test card ranges should be created.\n\nPermitted values:\n* Company\n* MerchantAccount\n> These values are case-sensitive.',
      }),
    testCardRanges: z
      .array(TestCardRangeSchema)
      .meta({ description: 'A list of test card ranges to create.' }),
  })
  .meta({ ref: 'CreateTestCardRangesRequest' })

export type CreateTestCardRangesRequest = z.infer<typeof CreateTestCardRangesRequestSchema>

export const TestCardRangeCreationResultSchema = z
  .object({
    cardNumberRangeEnd: z
      .string()
      .meta({
        description:
          'The last test card number in the generated test card range.\n\nExample: 5432 1234 1234 4321',
      }),
    cardNumberRangeStart: z
      .string()
      .meta({
        description:
          'The first test card number in the generated test card range.\n\nExample: 5432 1234 1234 1234',
      }),
    creationResultCode: z
      .enum(['ALREADY_EXISTS', 'CREATED', 'ERROR'])
      .meta({
        description:
          'Notification message. It informs about the outcome of the operation. Possible values:\n* CREATED\n* ALREADY_EXISTS\n* ERROR',
      }),
    message: z
      .string()
      .meta({ description: 'An optional information message about the result.' })
      .exactOptional(),
  })
  .meta({ ref: 'TestCardRangeCreationResult' })

export type TestCardRangeCreationResult = z.infer<typeof TestCardRangeCreationResultSchema>

export const CreateTestCardRangesResultSchema = z
  .object({
    rangeCreationResults: z
      .array(TestCardRangeCreationResultSchema)
      .meta({ description: 'The results of the test card creation.' }),
  })
  .meta({ ref: 'CreateTestCardRangesResult' })

export type CreateTestCardRangesResult = z.infer<typeof CreateTestCardRangesResultSchema>

export const ServiceErrorSchema = z
  .object({
    errorCode: z
      .string()
      .meta({ description: 'The error code mapped to the error message.' })
      .exactOptional(),
    errorType: z.string().meta({ description: 'The category of the error.' }).exactOptional(),
    message: z.string().meta({ description: 'A short explanation of the issue.' }).exactOptional(),
    pspReference: z
      .string()
      .meta({ description: 'The PSP reference of the payment.' })
      .exactOptional(),
    status: z.int32().meta({ description: 'The HTTP response status.' }).exactOptional(),
  })
  .meta({ ref: 'ServiceError' })

export type ServiceError = z.infer<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

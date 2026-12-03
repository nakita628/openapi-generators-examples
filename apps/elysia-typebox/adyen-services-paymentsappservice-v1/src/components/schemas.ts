import { t } from 'elysia'

export const SubMerchantDataSchema = t.Object({
  city: t.Optional(t.String({ description: 'The city of the sub-merchant.' })),
  country: t.Optional(t.String({ description: 'The country of the sub-merchant.' })),
  displayName: t.String({ minLength: 1, description: 'The display name of the merchant.' }),
  email: t.Optional(t.String({ format: 'email', description: 'The email of the sub-merchant.' })),
  id: t.String({ minLength: 1, description: "The sub-merchant's ID." }),
  mcc: t.String({ minLength: 1, description: 'The MCC of the sub-merchant.' }),
  name: t.String({ minLength: 1, description: 'The name of the sub-merchant.' }),
  phoneNumber: t.Optional(t.String({ description: 'The phone number of the sub-merchant.' })),
  postalCode: t.Optional(t.String({ description: 'The postal code of the sub-merchant.' })),
  state: t.Optional(t.String({ description: 'The state of the sub-merchant.' })),
  street: t.Optional(t.String({ description: 'The street of the sub-merchant.' })),
  taxId: t.Optional(t.String({ description: 'The tax ID of the sub-merchant.' })),
})

export const BoardingTokenRequestSchema = t.Object({
  boardingRequestToken: t.String({ description: 'The boardingToken request token.' }),
  subMerchantData: t.Optional(SubMerchantDataSchema),
})

export const BoardingTokenResponseSchema = t.Object({
  boardingToken: t.String({
    description: 'The boarding token that allows the Payments App to board.',
  }),
  installationId: t.String({ description: 'The unique identifier of the Payments App instance.' }),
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

export const PaymentsAppDtoSchema = t.Object({
  installationId: t.String({ description: 'The unique identifier of the Payments App instance.' }),
  merchantAccountCode: t.String({
    description: 'The account code associated with the Payments App instance.',
  }),
  merchantStoreCode: t.Optional(
    t.String({ description: 'The store code associated with the Payments App instance.' }),
  ),
  status: t.String({ description: 'The status of the Payments App instance.' }),
})

export const PaymentsAppResponseSchema = t.Object({
  paymentsApps: t.Array(PaymentsAppDtoSchema, { description: 'List of Payments Apps.' }),
})

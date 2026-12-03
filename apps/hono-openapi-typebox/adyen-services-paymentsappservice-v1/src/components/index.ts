import { Type, type Static } from 'typebox'

export const SubMerchantDataSchema = Type.Object(
  {
    city: Type.Optional(Type.String({ description: 'The city of the sub-merchant.' })),
    country: Type.Optional(Type.String({ description: 'The country of the sub-merchant.' })),
    displayName: Type.String({ minLength: 1, description: 'The display name of the merchant.' }),
    email: Type.Optional(
      Type.String({ format: 'email', description: 'The email of the sub-merchant.' }),
    ),
    id: Type.String({ minLength: 1, description: "The sub-merchant's ID." }),
    mcc: Type.String({ minLength: 1, description: 'The MCC of the sub-merchant.' }),
    name: Type.String({ minLength: 1, description: 'The name of the sub-merchant.' }),
    phoneNumber: Type.Optional(
      Type.String({ description: 'The phone number of the sub-merchant.' }),
    ),
    postalCode: Type.Optional(Type.String({ description: 'The postal code of the sub-merchant.' })),
    state: Type.Optional(Type.String({ description: 'The state of the sub-merchant.' })),
    street: Type.Optional(Type.String({ description: 'The street of the sub-merchant.' })),
    taxId: Type.Optional(Type.String({ description: 'The tax ID of the sub-merchant.' })),
  },
  { ref: 'SubMerchantData' },
)

export type SubMerchantData = Static<typeof SubMerchantDataSchema>

export const BoardingTokenRequestSchema = Type.Object(
  {
    boardingRequestToken: Type.String({ description: 'The boardingToken request token.' }),
    subMerchantData: Type.Optional(SubMerchantDataSchema),
  },
  { ref: 'BoardingTokenRequest' },
)

export type BoardingTokenRequest = Static<typeof BoardingTokenRequestSchema>

export const BoardingTokenResponseSchema = Type.Object(
  {
    boardingToken: Type.String({
      description: 'The boarding token that allows the Payments App to board.',
    }),
    installationId: Type.String({
      description: 'The unique identifier of the Payments App instance.',
    }),
  },
  { ref: 'BoardingTokenResponse' },
)

export type BoardingTokenResponse = Static<typeof BoardingTokenResponseSchema>

export const InvalidFieldSchema = Type.Object(
  {
    message: Type.String({ description: 'Description of the validation error.' }),
    name: Type.String({ description: 'The field that has an invalid value.' }),
    value: Type.String({ description: 'The invalid value.' }),
  },
  { ref: 'InvalidField' },
)

export type InvalidField = Static<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Type.Object(
  {
    detail: Type.Optional(
      Type.String({
        description: 'A human-readable explanation specific to this occurrence of the problem.',
      }),
    ),
    errorCode: Type.Optional(Type.String({ description: 'Unique business error code.' })),
    instance: Type.Optional(
      Type.String({
        description: 'A URI that identifies the specific occurrence of the problem if applicable.',
      }),
    ),
    invalidFields: Type.Optional(
      Type.Array(InvalidFieldSchema, {
        description: 'Array of fields with validation errors when applicable.',
      }),
    ),
    requestId: Type.Optional(Type.String({ description: 'The unique reference for the request.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP status code.' })),
    title: Type.Optional(
      Type.String({ description: 'A short, human-readable summary of the problem type.' }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
      }),
    ),
  },
  {
    ref: 'DefaultErrorResponseEntity',
    description: 'Standardized error response following RFC-7807 format',
    externalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
  },
)

export type DefaultErrorResponseEntity = Static<typeof DefaultErrorResponseEntitySchema>

export const PaymentsAppDtoSchema = Type.Object(
  {
    installationId: Type.String({
      description: 'The unique identifier of the Payments App instance.',
    }),
    merchantAccountCode: Type.String({
      description: 'The account code associated with the Payments App instance.',
    }),
    merchantStoreCode: Type.Optional(
      Type.String({ description: 'The store code associated with the Payments App instance.' }),
    ),
    status: Type.String({ description: 'The status of the Payments App instance.' }),
  },
  { ref: 'PaymentsAppDto' },
)

export type PaymentsAppDto = Static<typeof PaymentsAppDtoSchema>

export const PaymentsAppResponseSchema = Type.Object(
  { paymentsApps: Type.Array(PaymentsAppDtoSchema, { description: 'List of Payments Apps.' }) },
  { ref: 'PaymentsAppResponse' },
)

export type PaymentsAppResponse = Static<typeof PaymentsAppResponseSchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

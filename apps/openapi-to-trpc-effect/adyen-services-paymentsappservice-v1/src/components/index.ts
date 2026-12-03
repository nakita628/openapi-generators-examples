import { Schema } from 'effect'

export const SubMerchantDataSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'The city of the sub-merchant.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the sub-merchant.' }),
  ),
  displayName: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The display name of the merchant.' }),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email of the sub-merchant.' }),
  ),
  id: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: "The sub-merchant's ID." }),
  mcc: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The MCC of the sub-merchant.' }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'The name of the sub-merchant.' }),
  phoneNumber: Schema.optionalKey(
    Schema.String.annotate({ description: 'The phone number of the sub-merchant.' }),
  ),
  postalCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The postal code of the sub-merchant.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({ description: 'The state of the sub-merchant.' }),
  ),
  street: Schema.optionalKey(
    Schema.String.annotate({ description: 'The street of the sub-merchant.' }),
  ),
  taxId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The tax ID of the sub-merchant.' }),
  ),
})

export type SubMerchantDataSchema = Schema.Schema.Type<typeof SubMerchantDataSchema>

export const BoardingTokenRequestSchema = Schema.Struct({
  boardingRequestToken: Schema.String.annotate({ description: 'The boardingToken request token.' }),
  subMerchantData: Schema.optionalKey(
    SubMerchantDataSchema.annotate({ description: 'Data of the sub-merchant.' }),
  ),
})

export type BoardingTokenRequestSchema = Schema.Schema.Type<typeof BoardingTokenRequestSchema>

export const BoardingTokenResponseSchema = Schema.Struct({
  boardingToken: Schema.String.annotate({
    description: 'The boarding token that allows the Payments App to board.',
  }),
  installationId: Schema.String.annotate({
    description: 'The unique identifier of the Payments App instance.',
  }),
})

export type BoardingTokenResponseSchema = Schema.Schema.Type<typeof BoardingTokenResponseSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidFieldSchema = Schema.Schema.Type<typeof InvalidFieldSchema>

export const DefaultErrorResponseEntitySchema = Schema.Struct({
  detail: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A human-readable explanation specific to this occurrence of the problem.',
    }),
  ),
  errorCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique business error code.' }),
  ),
  instance: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URI that identifies the specific occurrence of the problem if applicable.',
    }),
  ),
  invalidFields: Schema.optionalKey(
    Schema.Array(InvalidFieldSchema).annotate({
      description: 'Array of fields with validation errors when applicable.',
    }),
  ),
  requestId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The unique reference for the request.' }),
  ),
  status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP status code.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'A short, human-readable summary of the problem type.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A URI that identifies the validation error type. It points to human-readable documentation for the problem type.',
    }),
  ),
}).annotate({
  description: 'Standardized error response following RFC-7807 format',
  jsonSchemaExternalDocs: { url: 'https://www.rfc-editor.org/rfc/rfc7807' },
})

export type DefaultErrorResponseEntitySchema = Schema.Schema.Type<
  typeof DefaultErrorResponseEntitySchema
>

export const PaymentsAppDtoSchema = Schema.Struct({
  installationId: Schema.String.annotate({
    description: 'The unique identifier of the Payments App instance.',
  }),
  merchantAccountCode: Schema.String.annotate({
    description: 'The account code associated with the Payments App instance.',
  }),
  merchantStoreCode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The store code associated with the Payments App instance.',
    }),
  ),
  status: Schema.String.annotate({ description: 'The status of the Payments App instance.' }),
})

export type PaymentsAppDtoSchema = Schema.Schema.Type<typeof PaymentsAppDtoSchema>

export const PaymentsAppResponseSchema = Schema.Struct({
  paymentsApps: Schema.Array(PaymentsAppDtoSchema).annotate({
    description: 'List of Payments Apps.',
  }),
})

export type PaymentsAppResponseSchema = Schema.Schema.Type<typeof PaymentsAppResponseSchema>

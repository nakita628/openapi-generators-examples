import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AmountSchema = Schema.Struct({
  currency: Schema.String.annotate({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
})

export type Amount = Schema.Schema.Type<typeof AmountSchema>

export const BalanceTransferTypeSchema = Schema.Literals([
  'tax',
  'fee',
  'terminalSale',
  'credit',
  'debit',
  'adjustment',
])

export type BalanceTransferType = Schema.Schema.Type<typeof BalanceTransferTypeSchema>

export const BalanceTransferRequestSchema = Schema.Struct({
  amount: AmountSchema.annotate({ description: 'The amount of the transfer.' }),
  fromMerchant: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The unique identifier of the source merchant account from which funds are deducted.',
  }),
  reference: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 0, {
        expected: 'a string of at least 0 characters',
      }),
      Schema.makeFilter((input) => [...input].length <= 80, {
        expected: 'a string of at most 80 characters',
      }),
    ).annotate({
      description: 'A reference for the balance transfer. Maximum length: 80 characters.',
    }),
  ),
  toMerchant: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({
    description:
      'The unique identifier of the destination merchant account to which funds are transferred.',
  }),
  type: BalanceTransferTypeSchema.annotate({
    description:
      'The type of balance transfer. Possible values: **tax**, **fee**, **terminalSale**, **credit**, **debit**, and **adjustment**.',
  }),
})

export type BalanceTransferRequest = Schema.Schema.Type<typeof BalanceTransferRequestSchema>

export const BalanceTransferResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date when the balance transfer was performed.' }),
  pspReference: Schema.String.annotate({
    description: "Adyen's 16-character string reference associated with the balance transfer.",
  }),
})

export type BalanceTransferResponse = Schema.Schema.Type<typeof BalanceTransferResponseSchema>

export const MerchantBalanceSchema = Schema.Struct({
  availableFund: Schema.optionalKey(AmountSchema),
  deposit: Schema.optionalKey(AmountSchema),
  merchantAccount: Schema.optionalKey(Schema.String),
  nextPayout: Schema.optionalKey(AmountSchema),
  pendingBalance: Schema.optionalKey(AmountSchema),
  reserve: Schema.optionalKey(AmountSchema),
})

export type MerchantBalance = Schema.Schema.Type<typeof MerchantBalanceSchema>

export const CompanyBalancesSchema = Schema.Struct({
  merchantBalancesOverview: Schema.optionalKey(Schema.Array(MerchantBalanceSchema)),
})

export type CompanyBalances = Schema.Schema.Type<typeof CompanyBalancesSchema>

export const InvalidFieldSchema = Schema.Struct({
  message: Schema.String.annotate({ description: 'Description of the validation error.' }),
  name: Schema.String.annotate({ description: 'The field that has an invalid value.' }),
  value: Schema.String.annotate({ description: 'The invalid value.' }),
})

export type InvalidField = Schema.Schema.Type<typeof InvalidFieldSchema>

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

export type DefaultErrorResponseEntity = Schema.Schema.Type<typeof DefaultErrorResponseEntitySchema>

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

export const getBalanceOverviewCompaniesCompanyAccountCodeBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ companyAccountCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CompanyBalancesSchema),
})

export const getBalanceOverviewMerchantsMerchantAccountCodeBalancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ merchantAccountCode: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      currency: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MerchantBalanceSchema),
})

export const postBalanceTransfersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(BalanceTransferRequestSchema),
  response: Schema.toStandardSchemaV1(BalanceTransferResponseSchema),
})

import { Type, type Static } from 'typebox'

export const AmountSchema = Type.Object(
  {
    currency: Type.String({
      description:
        'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
    }),
    value: Type.Integer({
      description:
        'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
    }),
  },
  { ref: 'Amount' },
)

export type Amount = Static<typeof AmountSchema>

export const BalanceTransferTypeSchema = Type.Union(
  [
    Type.Literal('tax'),
    Type.Literal('fee'),
    Type.Literal('terminalSale'),
    Type.Literal('credit'),
    Type.Literal('debit'),
    Type.Literal('adjustment'),
  ],
  { ref: 'BalanceTransferType' },
)

export type BalanceTransferType = Static<typeof BalanceTransferTypeSchema>

export const BalanceTransferRequestSchema = Type.Object(
  {
    amount: AmountSchema,
    fromMerchant: Type.String({
      minLength: 1,
      description:
        'The unique identifier of the source merchant account from which funds are deducted.',
    }),
    reference: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 80,
        description: 'A reference for the balance transfer. Maximum length: 80 characters.',
      }),
    ),
    toMerchant: Type.String({
      minLength: 1,
      description:
        'The unique identifier of the destination merchant account to which funds are transferred.',
    }),
    type: BalanceTransferTypeSchema,
  },
  { ref: 'BalanceTransferRequest' },
)

export type BalanceTransferRequest = Static<typeof BalanceTransferRequestSchema>

export const BalanceTransferResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date when the balance transfer was performed.',
    }),
    pspReference: Type.String({
      description: "Adyen's 16-character string reference associated with the balance transfer.",
    }),
  },
  { ref: 'BalanceTransferResponse' },
)

export type BalanceTransferResponse = Static<typeof BalanceTransferResponseSchema>

export const MerchantBalanceSchema = Type.Object(
  {
    availableFund: Type.Optional(AmountSchema),
    deposit: Type.Optional(AmountSchema),
    merchantAccount: Type.Optional(Type.String()),
    nextPayout: Type.Optional(AmountSchema),
    pendingBalance: Type.Optional(AmountSchema),
    reserve: Type.Optional(AmountSchema),
  },
  { ref: 'MerchantBalance' },
)

export type MerchantBalance = Static<typeof MerchantBalanceSchema>

export const CompanyBalancesSchema = Type.Object(
  { merchantBalancesOverview: Type.Optional(Type.Array(MerchantBalanceSchema)) },
  { ref: 'CompanyBalances' },
)

export type CompanyBalances = Static<typeof CompanyBalancesSchema>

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

export const ApiKeyAuthSecurityScheme = { type: 'apiKey', name: 'X-API-Key', in: 'header' }
export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }

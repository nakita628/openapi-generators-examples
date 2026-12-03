import { t } from 'elysia'

export const AmountSchema = t.Object({
  currency: t.String({
    description:
      'The three-character [ISO currency code](https://docs.adyen.com/development-resources/currency-codes#currency-codes) of the amount.',
  }),
  value: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description:
      'The numeric value of the amount, in [minor units](https://docs.adyen.com/development-resources/currency-codes#minor-units).',
  }),
})

export const BalanceTransferTypeSchema = t.UnionEnum(
  ['tax', 'fee', 'terminalSale', 'credit', 'debit', 'adjustment'],
  { default: undefined },
)

export const BalanceTransferRequestSchema = t.Object({
  amount: AmountSchema,
  fromMerchant: t.String({
    minLength: 1,
    description:
      'The unique identifier of the source merchant account from which funds are deducted.',
  }),
  reference: t.Optional(
    t.String({
      minLength: 0,
      maxLength: 80,
      description: 'A reference for the balance transfer. Maximum length: 80 characters.',
    }),
  ),
  toMerchant: t.String({
    minLength: 1,
    description:
      'The unique identifier of the destination merchant account to which funds are transferred.',
  }),
  type: BalanceTransferTypeSchema,
})

export const BalanceTransferResponseSchema = t.Object({
  createdAt: t.Date({ description: 'The date when the balance transfer was performed.' }),
  pspReference: t.String({
    description: "Adyen's 16-character string reference associated with the balance transfer.",
  }),
})

export const MerchantBalanceSchema = t.Object({
  availableFund: t.Optional(AmountSchema),
  deposit: t.Optional(AmountSchema),
  merchantAccount: t.Optional(t.String()),
  nextPayout: t.Optional(AmountSchema),
  pendingBalance: t.Optional(AmountSchema),
  reserve: t.Optional(AmountSchema),
})

export const CompanyBalancesSchema = t.Object({
  merchantBalancesOverview: t.Optional(t.Array(MerchantBalanceSchema)),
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

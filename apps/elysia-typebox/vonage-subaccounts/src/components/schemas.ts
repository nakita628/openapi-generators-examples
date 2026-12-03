import { t } from 'elysia'

export const InvalidNumberTransferErrorResponseSchema = t.Object(
  {
    detail: t.String({
      example:
        'Failed to perform transfer number {number} from account {from} to {to} - The relationship between these two accounts does not allow for number transfer',
    }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid Number Transfer' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/subaccounts#invalid-number-transfer',
    }),
  },
  { description: 'Invalid Transfer' },
)

export const TransferBalanceResponseSchema = t.Object({
  amount: t.Optional(t.Number({ example: 123.45, description: 'Balance transfer amount' })),
  balance_transfer_id: t.Optional(
    t.String({ example: '07b5-46e1-a527-85530e625800', description: 'Unique balance transfer ID' }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2019-03-02T16:34:49Z',
      description: 'The date and time when the balance transfer was executed',
    }),
  ),
  from: t.Optional(
    t.String({ example: '7c9738e6', description: 'Account the balance is transferred from' }),
  ),
  reference: t.Optional(
    t.String({
      example: 'This gets added to the audit log',
      description: 'Reference for the balance transfer',
    }),
  ),
  to: t.Optional(
    t.String({ example: 'ad6dc56f', description: 'Account the balance is transferred to' }),
  ),
})

export const ListBalanceTransfersResponseSchema = t.Object({
  _embedded: t.Optional(
    t.Object({ balance_transfers: t.Optional(t.Array(TransferBalanceResponseSchema)) }),
  ),
})

export const TransferCreditResponseSchema = t.Object({
  amount: t.Optional(t.Number({ example: 123.45, description: 'Credit transfer amount' })),
  created_at: t.Optional(
    t.String({
      example: '2019-03-02T16:34:49Z',
      description: 'The date and time when the credit transfer was executed',
    }),
  ),
  credit_transfer_id: t.Optional(
    t.String({ example: '07b5-46e1-a527-85530e625800', description: 'Unique credit transfer ID' }),
  ),
  from: t.Optional(
    t.String({ example: '7c9738e6', description: 'Account the credit is transferred from' }),
  ),
  reference: t.Optional(
    t.String({
      example: 'This gets added to the audit log',
      description: 'Reference for the credit transfer',
    }),
  ),
  to: t.Optional(
    t.String({ example: 'ad6dc56f', description: 'Account the credit is transferred to' }),
  ),
})

export const ListCreditTransfersResponseSchema = t.Object({
  _embedded: t.Optional(
    t.Object({ 'credit-transfers': t.Optional(t.Array(TransferCreditResponseSchema)) }),
  ),
})

export const ModifySubaccountRequestSchema = t.Object({
  name: t.Optional(t.String({ example: 'Subaccount department B' })),
  suspended: t.Optional(t.Boolean({ example: true })),
  use_primary_account_balance: t.Optional(t.Boolean({ example: false })),
})

export const NewSubaccountRequestSchema = t.Object({
  name: t.String({ maxLength: 80, example: 'Subaccount department A' }),
  secret: t.Optional(t.String({ example: 'Password123' })),
  use_primary_account_balance: t.Optional(t.Boolean({ example: false, default: true })),
})

export const ShortcodeNotFoundSchema = t.Object(
  {
    detail: t.String({
      example:
        'Could not transfer number {number} from account {from} to {to} - ShortCode not found',
    }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid Number Transfer' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/subaccounts#missing-number-transfer',
    }),
  },
  { description: 'Shortcode Not Found' },
)

export const SubaccountResponseSchema = t.Object({
  api_key: t.Optional(t.String({ example: 'bbe6222f', description: 'Unique subaccount ID.' })),
  balance: t.Optional(
    t.Number({
      example: 100.25,
      description:
        'Balance of the subAccount. Value is null if balance is shared with primary account.',
    }),
  ),
  created_at: t.Optional(
    t.String({
      example: '2018-03-02T16:34:49Z',
      description: 'Subaccount creation date and time.',
    }),
  ),
  credit_limit: t.Optional(
    t.Number({
      example: -100.25,
      description:
        'Credit limit of the subAccount. Value is null if balance is shared with primary account.',
    }),
  ),
  name: t.Optional(
    t.String({ example: 'Subaccount department A', description: 'Name of the subaccount.' }),
  ),
  primary_account_api_key: t.Optional(
    t.String({ example: 'acc6111f', description: 'Unique primary account ID.' }),
  ),
  suspended: t.Optional(
    t.Boolean({ example: false, description: 'Subaccount suspension status.' }),
  ),
  use_primary_account_balance: t.Optional(
    t.Boolean({
      example: true,
      description: 'Flag showing if balance is shared with primary account.',
    }),
  ),
})

export const SubaccountCreateResponseSchema = t.Intersect([
  t.Object({
    secret: t.Optional(
      t.String({ example: 'Password123', description: 'API secret of the subaccount.' }),
    ),
  }),
  SubaccountResponseSchema,
])

export const SubaccountsAllResponseSchema = t.Object({
  _embedded: t.Optional(
    t.Object({
      primary_account: t.Optional(SubaccountResponseSchema),
      subaccounts: t.Optional(t.Array(SubaccountResponseSchema)),
    }),
  ),
})

export const TransferBalanceOrCreditRequestSchema = t.Object({
  amount: t.Number({ example: '123.45' }),
  from: t.String({ example: '7c9738e6' }),
  reference: t.Optional(t.String({ example: 'This gets added to the audit log' })),
  to: t.String({ example: 'ad6dc56f' }),
})

export const TransferNumberRequestSchema = t.Object({
  country: t.Optional(t.String({ example: 'GB' })),
  from: t.Optional(t.String({ example: '7c9738e6' })),
  number: t.Optional(t.Number({ example: '23507703696' })),
  to: t.Optional(t.String({ example: 'ad6dc56f' })),
})

export const TransferNumberResponseSchema = t.Object({
  country: t.Optional(
    t.String({
      example: 'GB',
      description: 'The two character country code in ISO 3166-1 alpha-2 format',
    }),
  ),
  from: t.Optional(
    t.String({ example: '7c9738e6', description: 'Account the number is transferred from' }),
  ),
  number: t.Optional(t.String({ example: '235077036', description: 'Number transfered' })),
  to: t.Optional(
    t.String({ example: 'ad6dc56f', description: 'Account the number is transferred to' }),
  ),
})

export const UnprovisionedErrorResponseSchema = t.Object(
  {
    detail: t.String({
      example: 'Account acc6111f is not provisioned to access Subaccount Provisioning API',
    }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Authorisation error' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unprovisioned' }),
  },
  { description: 'Unprovisioned' },
)

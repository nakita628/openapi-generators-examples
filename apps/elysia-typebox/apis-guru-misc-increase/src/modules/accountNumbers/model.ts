import { t, type UnwrapSchema } from 'elysia'

export const AccountNumbersModel = {
  list_account_numbersQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(['active', 'disabled', 'canceled'], {
        description: 'The status to retrieve Account Numbers for.',
        default: undefined,
      }),
    ),
    account_id: t.Optional(
      t.String({
        description: 'Filter Account Numbers to those belonging to the specified Account.',
      }),
    ),
  }),
  retrieve_an_account_numberParams: t.Object({
    account_number_id: t.String({
      description: 'The identifier of the Account Number to retrieve.',
    }),
  }),
  update_an_account_numberParams: t.Object({
    account_number_id: t.String({ description: 'The identifier of the Account Number.' }),
  }),
} as const

export type AccountNumbersModel = {
  [k in keyof typeof AccountNumbersModel]: UnwrapSchema<(typeof AccountNumbersModel)[k]>
}

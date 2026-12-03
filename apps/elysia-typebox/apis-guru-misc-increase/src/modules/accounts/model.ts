import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  list_accountsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    entity_id: t.Optional(
      t.String({ description: 'Filter Accounts for those belonging to the specified Entity.' }),
    ),
    status: t.Optional(
      t.UnionEnum(['open', 'closed'], {
        description: 'Filter Accounts for those with the specified status.',
        default: undefined,
      }),
    ),
  }),
  retrieve_an_accountParams: t.Object({
    account_id: t.String({ description: 'The identifier of the Account to retrieve.' }),
  }),
  update_an_accountParams: t.Object({
    account_id: t.String({ description: 'The identifier of the Account to update.' }),
  }),
  close_an_accountParams: t.Object({
    account_id: t.String({ description: 'The identifier of the Account to close.' }),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}

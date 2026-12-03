import { t, type UnwrapSchema } from 'elysia'

export const ExternalAccountsModel = {
  list_external_accountsQuery: t.Object({
    cursor: t.Optional(t.String({ description: 'Return the page of entries after this one.' })),
    limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Limit the size of the list that is returned. The default (and maximum) is 100 objects.',
      }),
    ),
    'status.in': t.Optional(
      t.Array(t.UnionEnum(['active', 'archived'], { default: undefined }), {
        description:
          'Return results whose value is in the provided list. For GET requests, this should be encoded as a comma-delimited string, such as `?in=one,two,three`.',
      }),
    ),
  }),
  retrieve_an_external_accountParams: t.Object({
    external_account_id: t.String({ description: 'The identifier of the External Account.' }),
  }),
  update_an_external_accountParams: t.Object({
    external_account_id: t.String({ description: 'The external account identifier.' }),
  }),
} as const

export type ExternalAccountsModel = {
  [k in keyof typeof ExternalAccountsModel]: UnwrapSchema<(typeof ExternalAccountsModel)[k]>
}

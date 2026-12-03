import { t, type UnwrapSchema } from 'elysia'
import { AccountSchema } from '../../components/schemas'

export const AccountsModel = {
  GetAccountsQuery: t.Object({
    skip: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of items to skip in the resultset.',
      }),
    ),
    take: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of items to return in the resultset. The returned count can be equal or less than this number.',
      }),
    ),
    asset_type: t.Optional(
      t.UnionEnum(['domain', 'linux_hosting', 'mysql', 'dns', 'mailbox', 'windows_hosting'], {
        description: 'Asset types',
        default: undefined,
      }),
    ),
    identifier: t.Optional(
      t.Union([
        t.String({ description: 'Return only accounts, matching the specified identifier.' }),
        t.Null(),
      ]),
    ),
  }),
  GetAccountsResponse200: t.Array(AccountSchema),
  GetAccountParams: t.Object({ accountId: t.String() }),
  GetAccountQuery: t.Object({
    account_id: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The id of the account.',
    }),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}

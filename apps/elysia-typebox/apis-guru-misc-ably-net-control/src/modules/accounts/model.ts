import { t, type UnwrapSchema } from 'elysia'
import { AppResponseSchema } from '../../components/schemas'

export const AccountsModel = {
  getAccountsByAccount_idAppsParams: t.Object({ account_id: t.String() }),
  getAccountsByAccount_idAppsResponse200: t.Array(AppResponseSchema),
  postAccountsByAccount_idAppsParams: t.Object({ account_id: t.String() }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}

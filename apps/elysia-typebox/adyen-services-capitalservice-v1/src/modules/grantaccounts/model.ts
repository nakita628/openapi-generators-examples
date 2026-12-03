import { t, type UnwrapSchema } from 'elysia'

export const GrantaccountsModel = {
  getGrantAccountsIdParams: t.Object({ id: t.String() }),
} as const

export type GrantaccountsModel = {
  [k in keyof typeof GrantaccountsModel]: UnwrapSchema<(typeof GrantaccountsModel)[k]>
}

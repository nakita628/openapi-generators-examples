import { t, type UnwrapSchema } from 'elysia'
import { AccountDetailsSchema, MetaSchema } from '../../components/schemas'

export const AccountModel = {
  getAccountResponse200: t.Object({ data: AccountDetailsSchema, meta: MetaSchema }),
  patchAccountResponse200: t.Object({ data: AccountDetailsSchema, meta: MetaSchema }),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { AccountTypeSchema } from '../../components/schemas'

export const AccountTypesModel = {
  getAccount_typesQuery: t.Object({ expand: t.Optional(t.String()) }),
  getAccount_typesResponse200: t.Object({
    accounttypes: t.Array(AccountTypeSchema),
    total: t.Optional(t.Number({ description: 'total number of results' })),
  }),
  getAccount_typesById_account_typeParams: t.Object({
    id_account_type: t.Integer({ maximum: 9007199254740991 }),
  }),
  getAccount_typesById_account_typeQuery: t.Object({ expand: t.Optional(t.String()) }),
} as const

export type AccountTypesModel = {
  [k in keyof typeof AccountTypesModel]: UnwrapSchema<(typeof AccountTypesModel)[k]>
}

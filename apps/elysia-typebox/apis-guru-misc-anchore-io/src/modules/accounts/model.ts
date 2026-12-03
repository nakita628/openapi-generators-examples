import { t, type UnwrapSchema } from 'elysia'
import { UserSchema } from '../../components/schemas'

export const AccountsModel = {
  list_accountsQuery: t.Object({
    state: t.Optional(t.UnionEnum(['enabled', 'disabled', 'deleting'], { default: undefined })),
  }),
  get_accountParams: t.Object({ accountname: t.String() }),
  delete_accountParams: t.Object({ accountname: t.String() }),
  update_account_stateParams: t.Object({ accountname: t.String() }),
  list_usersParams: t.Object({ accountname: t.String() }),
  list_usersResponse200: t.Array(UserSchema, { description: 'List of user credential records' }),
  create_userParams: t.Object({ accountname: t.String() }),
  get_account_userParams: t.Object({ accountname: t.String(), username: t.String() }),
  delete_userParams: t.Object({ accountname: t.String(), username: t.String() }),
  list_user_credentialsParams: t.Object({ accountname: t.String(), username: t.String() }),
  create_user_credentialParams: t.Object({ accountname: t.String(), username: t.String() }),
  delete_user_credentialParams: t.Object({ accountname: t.String(), username: t.String() }),
  delete_user_credentialQuery: t.Object({ credential_type: t.Literal('password') }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}

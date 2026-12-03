import { t, type UnwrapSchema } from 'elysia'
import { MemberSchema } from '../../components/schemas'

export const MembersModel = {
  listMembersForAccountParams: t.Object({ account_slug: t.String() }),
  listMembersForAccountResponse200: t.Array(MemberSchema),
  addMemberToAccountParams: t.Object({ account_slug: t.String() }),
  addMemberToAccountResponse200: t.Array(MemberSchema),
  getAccountMemberParams: t.Object({ account_slug: t.String(), member_id: t.String() }),
  updateAccountMemberParams: t.Object({ account_slug: t.String(), member_id: t.String() }),
  removeAccountMemberParams: t.Object({ account_slug: t.String(), member_id: t.String() }),
} as const

export type MembersModel = {
  [k in keyof typeof MembersModel]: UnwrapSchema<(typeof MembersModel)[k]>
}

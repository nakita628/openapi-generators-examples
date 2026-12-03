import { t, type UnwrapSchema } from 'elysia'

export const UserInvitesModel = {
  getUserInviteParams: t.Object({ userInviteId: t.String() }),
  deleteUserInviteParams: t.Object({ userInviteId: t.String() }),
  resendUserInviteParams: t.Object({ userInviteId: t.String() }),
} as const

export type UserInvitesModel = {
  [k in keyof typeof UserInvitesModel]: UnwrapSchema<(typeof UserInvitesModel)[k]>
}

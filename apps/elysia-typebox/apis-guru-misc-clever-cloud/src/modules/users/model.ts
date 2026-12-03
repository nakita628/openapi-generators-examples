import { t, type UnwrapSchema } from 'elysia'
import { ApplicationSchema } from '../../components/schemas'

export const UsersModel = {
  postUsersQuery: t.Object({
    invitationKey: t.Optional(t.String()),
    addonBetaInvitationKey: t.Optional(t.String()),
    email: t.Optional(t.String()),
    pass: t.Optional(t.String()),
    url_next: t.Optional(t.String()),
    terms: t.Optional(t.String()),
  }),
  getUsersIdParams: t.Object({ userId: t.String() }),
  getUsersIdApplicationsParams: t.Object({ userId: t.String() }),
  getUsersIdApplicationsResponse200: t.Array(ApplicationSchema),
  getUsersUserIdGitInfoParams: t.Object({ userId: t.String() }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }

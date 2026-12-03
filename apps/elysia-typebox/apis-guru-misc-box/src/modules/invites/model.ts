import { t, type UnwrapSchema } from 'elysia'

export const InvitesModel = {
  post_invitesQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_invitesBody: t.Object({
    actionable_by: t.Object(
      {
        login: t.Optional(
          t.String({ example: 'john@example.com', description: 'The login of the invited user' }),
        ),
      },
      { description: 'The user to invite' },
    ),
    enterprise: t.Object(
      { id: t.String({ example: '1232234', description: 'The ID of the enterprise' }) },
      { description: 'The enterprise to invite the user to' },
    ),
  }),
  get_invites_idParams: t.Object({ invite_id: t.String() }),
  get_invites_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
} as const

export type InvitesModel = {
  [k in keyof typeof InvitesModel]: UnwrapSchema<(typeof InvitesModel)[k]>
}

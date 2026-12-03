import { t, type UnwrapSchema } from 'elysia'

export const InvitesModel = {
  post_invitesQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  post_invitesBody: t.Object({
    enterprise: t.Object(
      { id: t.String({ example: '1232234', description: 'The ID of the enterprise.' }) },
      { description: 'The enterprise to invite the user to.' },
    ),
    actionable_by: t.Object(
      {
        login: t.Optional(
          t.String({ example: 'john@example.com', description: 'The login of the invited user.' }),
        ),
      },
      { description: 'The user to invite.' },
    ),
    is_auto_roll_in_enabled: t.Optional(
      t.Boolean({
        example: true,
        description:
          "If set to `true`, the user is added to the enterprise\nautomatically after 14 days instead of having to accept the\ninvite. Only unmanaged users can be invited this way.\nAvailability depends on the enterprise's plan.",
        default: false,
      }),
    ),
  }),
  get_invites_idParams: t.Object({ invite_id: t.String() }),
  get_invites_idQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
} as const

export type InvitesModel = {
  [k in keyof typeof InvitesModel]: UnwrapSchema<(typeof InvitesModel)[k]>
}

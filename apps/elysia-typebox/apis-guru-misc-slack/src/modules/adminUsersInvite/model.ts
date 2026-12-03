import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersInviteModel = {
  admin_users_inviteHeaders: t.Object({ token: t.String() }),
  admin_users_inviteBody: t.Object({
    channel_ids: t.String({
      description:
        'A comma-separated list of `channel_id`s for this user to join. At least one channel is required.',
    }),
    custom_message: t.Optional(
      t.String({ description: 'An optional message to send to the user in the invite email.' }),
    ),
    email: t.String({ description: 'The email address of the person to invite.' }),
    guest_expiration_ts: t.Optional(
      t.String({
        description:
          'Timestamp when guest account should be disabled. Only include this timestamp if you are inviting a guest user and you want their account to expire on a certain date.',
      }),
    ),
    is_restricted: t.Optional(
      t.BooleanString({ description: 'Is this user a multi-channel guest user? (default: false)' }),
    ),
    is_ultra_restricted: t.Optional(
      t.BooleanString({
        description: 'Is this user a single channel guest user? (default: false)',
      }),
    ),
    real_name: t.Optional(t.String({ description: 'Full name of the user.' })),
    resend: t.Optional(
      t.BooleanString({
        description:
          'Allow this invite to be resent in the future if a user has not signed up yet. (default: false)',
      }),
    ),
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
  }),
  admin_users_inviteResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_inviteResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersInviteModel = {
  [k in keyof typeof AdminUsersInviteModel]: UnwrapSchema<(typeof AdminUsersInviteModel)[k]>
}

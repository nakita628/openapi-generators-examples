import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersAssignModel = {
  admin_users_assignHeaders: t.Object({ token: t.String() }),
  admin_users_assignBody: t.Object({
    channel_ids: t.Optional(
      t.String({
        description: 'Comma separated values of channel IDs to add user in the new workspace.',
      }),
    ),
    is_restricted: t.Optional(
      t.BooleanString({ description: 'True if user should be added to the workspace as a guest.' }),
    ),
    is_ultra_restricted: t.Optional(
      t.BooleanString({
        description: 'True if user should be added to the workspace as a single-channel guest.',
      }),
    ),
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: t.String({ description: 'The ID of the user to add to the workspace.' }),
  }),
  admin_users_assignResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_assignResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersAssignModel = {
  [k in keyof typeof AdminUsersAssignModel]: UnwrapSchema<(typeof AdminUsersAssignModel)[k]>
}

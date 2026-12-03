import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersSetregularModel = {
  admin_users_setRegularHeaders: t.Object({ token: t.String() }),
  admin_users_setRegularBody: t.Object({
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: t.String({ description: 'The ID of the user to designate as a regular user.' }),
  }),
  admin_users_setRegularResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_setRegularResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersSetregularModel = {
  [k in keyof typeof AdminUsersSetregularModel]: UnwrapSchema<(typeof AdminUsersSetregularModel)[k]>
}

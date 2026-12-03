import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersRemoveModel = {
  admin_users_removeHeaders: t.Object({ token: t.String() }),
  admin_users_removeBody: t.Object({
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: t.String({ description: 'The ID of the user to remove.' }),
  }),
  admin_users_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_removeResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersRemoveModel = {
  [k in keyof typeof AdminUsersRemoveModel]: UnwrapSchema<(typeof AdminUsersRemoveModel)[k]>
}

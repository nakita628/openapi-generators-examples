import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersSetownerModel = {
  admin_users_setOwnerHeaders: t.Object({ token: t.String() }),
  admin_users_setOwnerBody: t.Object({
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: t.String({ description: 'Id of the user to promote to owner.' }),
  }),
  admin_users_setOwnerResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_setOwnerResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersSetownerModel = {
  [k in keyof typeof AdminUsersSetownerModel]: UnwrapSchema<(typeof AdminUsersSetownerModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersSessionInvalidateModel = {
  admin_users_session_invalidateHeaders: t.Object({ token: t.String() }),
  admin_users_session_invalidateBody: t.Object({
    session_id: t.Integer({ maximum: 9007199254740991 }),
    team_id: t.String({ description: 'ID of the team that the session belongs to' }),
  }),
  admin_users_session_invalidateResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_session_invalidateResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersSessionInvalidateModel = {
  [k in keyof typeof AdminUsersSessionInvalidateModel]: UnwrapSchema<
    (typeof AdminUsersSessionInvalidateModel)[k]
  >
}

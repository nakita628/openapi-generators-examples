import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersSessionResetModel = {
  admin_users_session_resetHeaders: t.Object({ token: t.String() }),
  admin_users_session_resetBody: t.Object({
    mobile_only: t.Optional(
      t.BooleanString({ description: 'Only expire mobile sessions (default: false)' }),
    ),
    user_id: t.String({ description: 'The ID of the user to wipe sessions for' }),
    web_only: t.Optional(
      t.BooleanString({ description: 'Only expire web sessions (default: false)' }),
    ),
  }),
  admin_users_session_resetResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_session_resetResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersSessionResetModel = {
  [k in keyof typeof AdminUsersSessionResetModel]: UnwrapSchema<
    (typeof AdminUsersSessionResetModel)[k]
  >
}

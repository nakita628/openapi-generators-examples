import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsersSetexpirationModel = {
  admin_users_setExpirationHeaders: t.Object({ token: t.String() }),
  admin_users_setExpirationBody: t.Object({
    expiration_ts: t.Integer({
      maximum: 9007199254740991,
      description: 'Timestamp when guest account should be disabled.',
    }),
    team_id: t.String({ description: 'The ID (`T1234`) of the workspace.' }),
    user_id: t.String({ description: 'The ID of the user to set an expiration for.' }),
  }),
  admin_users_setExpirationResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_users_setExpirationResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsersSetexpirationModel = {
  [k in keyof typeof AdminUsersSetexpirationModel]: UnwrapSchema<
    (typeof AdminUsersSetexpirationModel)[k]
  >
}

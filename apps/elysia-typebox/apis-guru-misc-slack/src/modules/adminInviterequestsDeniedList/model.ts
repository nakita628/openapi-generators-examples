import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminInviterequestsDeniedListModel = {
  admin_inviteRequests_denied_listQuery: t.Object({
    team_id: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  admin_inviteRequests_denied_listHeaders: t.Object({ token: t.String() }),
  admin_inviteRequests_denied_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_inviteRequests_denied_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminInviterequestsDeniedListModel = {
  [k in keyof typeof AdminInviterequestsDeniedListModel]: UnwrapSchema<
    (typeof AdminInviterequestsDeniedListModel)[k]
  >
}

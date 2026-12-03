import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsAdminsListModel = {
  admin_teams_admins_listQuery: t.Object({
    token: t.String(),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    team_id: t.String(),
  }),
  admin_teams_admins_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_admins_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsAdminsListModel = {
  [k in keyof typeof AdminTeamsAdminsListModel]: UnwrapSchema<(typeof AdminTeamsAdminsListModel)[k]>
}

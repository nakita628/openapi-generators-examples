import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminTeamsOwnersListModel = {
  admin_teams_owners_listQuery: t.Object({
    token: t.String(),
    team_id: t.String(),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  admin_teams_owners_listResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_teams_owners_listResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminTeamsOwnersListModel = {
  [k in keyof typeof AdminTeamsOwnersListModel]: UnwrapSchema<(typeof AdminTeamsOwnersListModel)[k]>
}

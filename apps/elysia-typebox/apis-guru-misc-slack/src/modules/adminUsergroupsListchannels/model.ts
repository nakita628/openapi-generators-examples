import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsergroupsListchannelsModel = {
  admin_usergroups_listChannelsQuery: t.Object({
    usergroup_id: t.String(),
    team_id: t.Optional(t.String()),
    include_num_members: t.Optional(t.Boolean()),
  }),
  admin_usergroups_listChannelsHeaders: t.Object({ token: t.String() }),
  admin_usergroups_listChannelsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_usergroups_listChannelsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsergroupsListchannelsModel = {
  [k in keyof typeof AdminUsergroupsListchannelsModel]: UnwrapSchema<
    (typeof AdminUsergroupsListchannelsModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsergroupsAddchannelsModel = {
  admin_usergroups_addChannelsHeaders: t.Object({ token: t.String() }),
  admin_usergroups_addChannelsBody: t.Object({
    channel_ids: t.String({ description: 'Comma separated string of channel IDs.' }),
    team_id: t.Optional(t.String({ description: 'The workspace to add default channels in.' })),
    usergroup_id: t.String({ description: 'ID of the IDP group to add default channels for.' }),
  }),
  admin_usergroups_addChannelsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_usergroups_addChannelsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsergroupsAddchannelsModel = {
  [k in keyof typeof AdminUsergroupsAddchannelsModel]: UnwrapSchema<
    (typeof AdminUsergroupsAddchannelsModel)[k]
  >
}

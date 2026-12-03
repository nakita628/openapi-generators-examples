import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminUsergroupsRemovechannelsModel = {
  admin_usergroups_removeChannelsHeaders: t.Object({ token: t.String() }),
  admin_usergroups_removeChannelsBody: t.Object({
    channel_ids: t.String({ description: 'Comma-separated string of channel IDs' }),
    usergroup_id: t.String({ description: 'ID of the IDP Group' }),
  }),
  admin_usergroups_removeChannelsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_usergroups_removeChannelsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminUsergroupsRemovechannelsModel = {
  [k in keyof typeof AdminUsergroupsRemovechannelsModel]: UnwrapSchema<
    (typeof AdminUsergroupsRemovechannelsModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsRestrictaccessAddgroupModel = {
  admin_conversations_restrictAccess_addGroupBody: t.Object({
    channel_id: t.String({ description: 'The channel to link this group to.' }),
    group_id: t.String({
      description:
        'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
    }),
    team_id: t.Optional(
      t.String({
        description:
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      }),
    ),
    token: t.String({
      description: 'Authentication token. Requires scope: `admin.conversations:write`',
    }),
  }),
  admin_conversations_restrictAccess_addGroupResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_conversations_restrictAccess_addGroupResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminConversationsRestrictaccessAddgroupModel = {
  [k in keyof typeof AdminConversationsRestrictaccessAddgroupModel]: UnwrapSchema<
    (typeof AdminConversationsRestrictaccessAddgroupModel)[k]
  >
}

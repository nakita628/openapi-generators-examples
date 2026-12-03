import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsRestrictaccessListgroupsModel = {
  admin_conversations_restrictAccess_listGroupsQuery: t.Object({
    token: t.String(),
    channel_id: t.String(),
    team_id: t.Optional(t.String()),
  }),
  admin_conversations_restrictAccess_listGroupsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_conversations_restrictAccess_listGroupsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminConversationsRestrictaccessListgroupsModel = {
  [k in keyof typeof AdminConversationsRestrictaccessListgroupsModel]: UnwrapSchema<
    (typeof AdminConversationsRestrictaccessListgroupsModel)[k]
  >
}

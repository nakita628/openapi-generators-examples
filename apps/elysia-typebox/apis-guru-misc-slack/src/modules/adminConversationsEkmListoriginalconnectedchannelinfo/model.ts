import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsEkmListoriginalconnectedchannelinfoModel = {
  admin_conversations_ekm_listOriginalConnectedChannelInfoQuery: t.Object({
    token: t.String(),
    channel_ids: t.Optional(t.String()),
    team_ids: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
  }),
  admin_conversations_ekm_listOriginalConnectedChannelInfoResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_conversations_ekm_listOriginalConnectedChannelInfoResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminConversationsEkmListoriginalconnectedchannelinfoModel = {
  [k in keyof typeof AdminConversationsEkmListoriginalconnectedchannelinfoModel]: UnwrapSchema<
    (typeof AdminConversationsEkmListoriginalconnectedchannelinfoModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsSetteamsModel = {
  admin_conversations_setTeamsHeaders: t.Object({ token: t.String() }),
  admin_conversations_setTeamsBody: t.Object({
    channel_id: t.String({
      description: 'The encoded `channel_id` to add or remove to workspaces.',
    }),
    org_channel: t.Optional(
      t.BooleanString({ description: 'True if channel has to be converted to an org channel' }),
    ),
    target_team_ids: t.Optional(
      t.String({
        description:
          'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
      }),
    ),
    team_id: t.Optional(
      t.String({
        description:
          'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
      }),
    ),
  }),
  admin_conversations_setTeamsResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      title: 'Default success template',
      description:
        'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
    },
  ),
  admin_conversations_setTeamsResponsedefault: t.Object(
    { ok: DefsOkFalseSchema },
    {
      title: 'Default error template',
      description:
        'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
    },
  ),
} as const

export type AdminConversationsSetteamsModel = {
  [k in keyof typeof AdminConversationsSetteamsModel]: UnwrapSchema<
    (typeof AdminConversationsSetteamsModel)[k]
  >
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const AdminConversationsCreateModel = {
  admin_conversations_createHeaders: t.Object({ token: t.String() }),
  admin_conversations_createBody: t.Object({
    description: t.Optional(
      t.String({ description: 'Description of the public or private channel to create.' }),
    ),
    is_private: t.BooleanString({
      description: 'When `true`, creates a private channel instead of a public channel',
    }),
    name: t.String({ description: 'Name of the public or private channel to create.' }),
    org_wide: t.Optional(
      t.BooleanString({
        description:
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
      }),
    ),
    team_id: t.Optional(
      t.String({
        description:
          'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
      }),
    ),
  }),
  admin_conversations_createResponse200: t.Object(
    { channel_id: t.Optional(DefsChannelIdSchema), ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'admin.conversations.create schema',
      description: 'Schema for successful response of admin.conversations.create',
    },
  ),
  admin_conversations_createResponsedefault: t.Object(
    {
      error: t.UnionEnum(
        [
          'feature_not_enabled',
          'name_taken',
          'restricted_action',
          'team_not_found',
          'invalid_team',
          'invalid_name',
          'could_not_create_channel',
          'team_id_or_org_required',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'admin.conversations.create error schema',
      description: 'Schema for error response from admin.conversations.create',
    },
  ),
} as const

export type AdminConversationsCreateModel = {
  [k in keyof typeof AdminConversationsCreateModel]: UnwrapSchema<
    (typeof AdminConversationsCreateModel)[k]
  >
}

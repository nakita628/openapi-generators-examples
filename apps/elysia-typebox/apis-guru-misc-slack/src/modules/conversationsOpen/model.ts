import { t, type UnwrapSchema } from 'elysia'
import {
  DefsDmIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTsSchema,
  DefsUserIdSchema,
  ObjsConversationSchema,
  ObjsMessageSchema,
} from '../../components/schemas'

export const ConversationsOpenModel = {
  conversations_openHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_openBody: t.Object({
    channel: t.Optional(
      t.String({
        description:
          "Resume a conversation by supplying an `im` or `mpim`'s ID. Or provide the `users` field instead.",
      }),
    ),
    return_im: t.Optional(
      t.BooleanString({
        description: 'Boolean, indicates you want the full IM channel definition in the response.',
      }),
    ),
    users: t.Optional(
      t.String({
        description:
          'Comma separated lists of users. If only one user is included, this creates a 1:1 DM.  The ordering of the users is preserved whenever a multi-person direct message is returned. Supply a `channel` when not supplying `users`.',
      }),
    ),
  }),
  conversations_openResponse200: t.Object(
    {
      already_open: t.Optional(t.Boolean()),
      channel: t.Array(
        t.Union([
          ObjsConversationSchema,
          t.Object(
            {
              created: t.Optional(t.String()),
              id: DefsDmIdSchema,
              is_im: t.Optional(t.Boolean()),
              is_open: t.Optional(t.Boolean()),
              last_read: t.Optional(DefsTsSchema),
              latest: t.Optional(ObjsMessageSchema),
              unread_count: t.Optional(t.Number()),
              unread_count_display: t.Optional(t.Number()),
              user: t.Optional(DefsUserIdSchema),
            },
            { additionalProperties: false },
          ),
        ]),
      ),
      no_op: t.Optional(t.Boolean()),
      ok: DefsOkTrueSchema,
    },
    {
      additionalProperties: false,
      title: 'conversations.open success schema',
      description:
        'Schema for successful response from conversations.open method when opening channels, ims, mpims',
    },
  ),
  conversations_openResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'method_not_supported_for_channel_type',
          'user_not_found',
          'user_not_visible',
          'user_disabled',
          'users_list_not_supplied',
          'not_enough_users',
          'too_many_users',
          'invalid_user_combination',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeout',
          'upgrade_required',
          'channel_not_found',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'conversations.open error schema',
      description: 'Schema for error response from conversations.open method',
    },
  ),
} as const

export type ConversationsOpenModel = {
  [k in keyof typeof ConversationsOpenModel]: UnwrapSchema<(typeof ConversationsOpenModel)[k]>
}

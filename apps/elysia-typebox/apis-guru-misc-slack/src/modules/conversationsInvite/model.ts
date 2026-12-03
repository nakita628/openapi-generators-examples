import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsConversationSchema,
} from '../../components/schemas'

export const ConversationsInviteModel = {
  conversations_inviteHeaders: t.Object({ token: t.Optional(t.String()) }),
  conversations_inviteBody: t.Object({
    channel: t.Optional(
      t.String({ description: 'The ID of the public or private channel to invite user(s) to.' }),
    ),
    users: t.Optional(
      t.String({
        description: 'A comma separated list of user IDs. Up to 1000 users may be listed.',
      }),
    ),
  }),
  conversations_inviteResponse200: t.Object(
    { channel: ObjsConversationSchema, ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'conversations.invite error schema',
      description: 'Schema for successful response from conversations.invite method',
    },
  ),
  conversations_inviteResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.Optional(
        t.UnionEnum(
          [
            'method_not_supported_for_channel_type',
            'missing_scope',
            'channel_not_found',
            'user_not_found',
            'no_user',
            'cant_invite_self',
            'not_in_channel',
            'already_in_channel',
            'is_archived',
            'cant_invite',
            'too_many_users',
            'ura_max_channels',
            'not_authed',
            'invalid_auth',
            'account_inactive',
            'user_is_bot',
            'user_is_restricted',
            'user_is_ultra_restricted',
            'invalid_arg_name',
            'invalid_array_arg',
            'invalid_charset',
            'invalid_form_data',
            'invalid_post_type',
            'missing_post_type',
            'invalid_json',
            'json_not_object',
            'request_timeout',
            'upgrade_required',
            'team_added_to_org',
            'missing_charset',
            'superfluous_charset',
          ],
          { default: undefined },
        ),
      ),
      errors: t.Optional(
        t.Array(
          t.Object(
            {
              error: t.UnionEnum(
                [
                  'method_not_supported_for_channel_type',
                  'missing_scope',
                  'channel_not_found',
                  'user_not_found',
                  'no_user',
                  'cant_invite_self',
                  'not_in_channel',
                  'already_in_channel',
                  'is_archived',
                  'cant_invite',
                  'too_many_users',
                  'ura_max_channels',
                  'not_authed',
                  'invalid_auth',
                  'account_inactive',
                  'user_is_bot',
                  'user_is_restricted',
                  'user_is_ultra_restricted',
                  'invalid_arg_name',
                  'invalid_array_arg',
                  'invalid_charset',
                  'invalid_form_data',
                  'invalid_post_type',
                  'missing_post_type',
                  'invalid_json',
                  'json_not_object',
                  'request_timeout',
                  'upgrade_required',
                  'team_added_to_org',
                  'missing_charset',
                  'superfluous_charset',
                ],
                { default: undefined },
              ),
              ok: DefsOkFalseSchema,
              user: t.Optional(DefsUserIdSchema),
            },
            { additionalProperties: false },
          ),
          {
            minItems: 1,
            uniqueItems: true,
            title: 'errors is returned when an error associates an user',
          },
        ),
      ),
      needed: t.Optional(t.String()),
      ok: DefsOkFalseSchema,
      provided: t.Optional(t.String()),
    },
    {
      additionalProperties: false,
      title: 'conversations.invite error schema',
      description: 'Schema for error response from conversations.invite method',
    },
  ),
} as const

export type ConversationsInviteModel = {
  [k in keyof typeof ConversationsInviteModel]: UnwrapSchema<(typeof ConversationsInviteModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ChatDeletescheduledmessageModel = {
  chat_deleteScheduledMessageHeaders: t.Object({ token: t.String() }),
  chat_deleteScheduledMessageBody: t.Object({
    as_user: t.Optional(
      t.BooleanString({
        description:
          'Pass true to delete the message as the authed user with `chat:write:user` scope. [Bot users](/bot-users) in this context are considered authed users. If unused or false, the message will be deleted with `chat:write:bot` scope.',
      }),
    ),
    channel: t.String({ description: 'The channel the scheduled_message is posting to' }),
    scheduled_message_id: t.String({
      description: '`scheduled_message_id` returned from call to chat.scheduleMessage',
    }),
  }),
  chat_deleteScheduledMessageResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'chat.deleteScheduledMessage schema',
      description: 'Schema for successful response from chat.deleteScheduledMessage method',
    },
  ),
  chat_deleteScheduledMessageResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'invalid_scheduled_message_id',
          'channel_not_found',
          'bad_token',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'ekm_access_denied',
          'missing_scope',
          'invalid_arguments',
          'invalid_arg_name',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_type',
          'missing_post_type',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeout',
          'upgrade_required',
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'chat.deleteScheduledMessage error schema',
      description: 'Schema for error response from chat.deleteScheduledMessage method',
    },
  ),
} as const

export type ChatDeletescheduledmessageModel = {
  [k in keyof typeof ChatDeletescheduledmessageModel]: UnwrapSchema<
    (typeof ChatDeletescheduledmessageModel)[k]
  >
}

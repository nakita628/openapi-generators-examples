import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ReactionsAddModel = {
  reactions_addHeaders: t.Object({ token: t.String() }),
  reactions_addBody: t.Object({
    channel: t.String({ description: 'Channel where the message to add reaction to was posted.' }),
    name: t.String({ description: 'Reaction (emoji) name.' }),
    timestamp: t.String({ description: 'Timestamp of the message to add reaction to.' }),
  }),
  reactions_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'reactions.add schema',
      description: 'Schema for successful response from reactions.add method',
    },
  ),
  reactions_addResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'bad_timestamp',
          'message_not_found',
          'no_item_specified',
          'invalid_name',
          'already_reacted',
          'too_many_emoji',
          'too_many_reactions',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'no_permission',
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
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'reactions.add error schema',
      description: 'Schema for error response from reactions.add method',
    },
  ),
} as const

export type ReactionsAddModel = {
  [k in keyof typeof ReactionsAddModel]: UnwrapSchema<(typeof ReactionsAddModel)[k]>
}

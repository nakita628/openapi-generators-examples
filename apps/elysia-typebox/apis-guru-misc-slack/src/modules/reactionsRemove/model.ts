import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const ReactionsRemoveModel = {
  reactions_removeHeaders: t.Object({ token: t.String() }),
  reactions_removeBody: t.Object({
    channel: t.Optional(
      t.String({ description: 'Channel where the message to remove reaction from was posted.' }),
    ),
    file: t.Optional(t.String({ description: 'File to remove reaction from.' })),
    file_comment: t.Optional(t.String({ description: 'File comment to remove reaction from.' })),
    name: t.String({ description: 'Reaction (emoji) name.' }),
    timestamp: t.Optional(
      t.String({ description: 'Timestamp of the message to remove reaction from.' }),
    ),
  }),
  reactions_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'reactions.remove schema',
      description: 'Schema for successful response from reactions.remove method',
    },
  ),
  reactions_removeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'bad_timestamp',
          'file_not_found',
          'file_comment_not_found',
          'message_not_found',
          'no_item_specified',
          'invalid_name',
          'no_reaction',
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
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'reactions.remove error schema',
      description: 'Schema for error response from reactions.remove method',
    },
  ),
} as const

export type ReactionsRemoveModel = {
  [k in keyof typeof ReactionsRemoveModel]: UnwrapSchema<(typeof ReactionsRemoveModel)[k]>
}

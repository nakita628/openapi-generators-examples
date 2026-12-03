import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const StarsRemoveModel = {
  stars_removeHeaders: t.Object({ token: t.String() }),
  stars_removeBody: t.Object({
    channel: t.Optional(
      t.String({
        description:
          'Channel to remove star from, or channel where the message to remove star from was posted (used with `timestamp`).',
      }),
    ),
    file: t.Optional(t.String({ description: 'File to remove star from.' })),
    file_comment: t.Optional(t.String({ description: 'File comment to remove star from.' })),
    timestamp: t.Optional(
      t.String({ description: 'Timestamp of the message to remove star from.' }),
    ),
  }),
  stars_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'stars.remove schema',
      description: 'Schema for successful response from stars.remove method',
    },
  ),
  stars_removeResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'bad_timestamp',
          'message_not_found',
          'file_not_found',
          'file_comment_not_found',
          'channel_not_found',
          'no_item_specified',
          'not_starred',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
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
      title: 'stars.remove error schema',
      description: 'Schema for error response from stars.remove method',
    },
  ),
} as const

export type StarsRemoveModel = {
  [k in keyof typeof StarsRemoveModel]: UnwrapSchema<(typeof StarsRemoveModel)[k]>
}

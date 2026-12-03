import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const PinsAddModel = {
  pins_addHeaders: t.Object({ token: t.String() }),
  pins_addBody: t.Object({
    channel: t.String({ description: 'Channel to pin the item in.' }),
    timestamp: t.Optional(t.String({ description: 'Timestamp of the message to pin.' })),
  }),
  pins_addResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'pins.add schema',
      description: 'Schema for successful response from pins.add method',
    },
  ),
  pins_addResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'bad_timestamp',
          'message_not_found',
          'channel_not_found',
          'no_item_specified',
          'already_pinned',
          'permission_denied',
          'file_not_shared',
          'not_pinnable',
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
      title: 'pins.add error schema',
      description: 'Schema for error response from pins.add method',
    },
  ),
} as const

export type PinsAddModel = {
  [k in keyof typeof PinsAddModel]: UnwrapSchema<(typeof PinsAddModel)[k]>
}

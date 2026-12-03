import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../../components/schemas'

export const PinsRemoveModel = {
  pins_removeHeaders: t.Object({ token: t.String() }),
  pins_removeBody: t.Object({
    channel: t.String({ description: 'Channel where the item is pinned to.' }),
    timestamp: t.Optional(t.String({ description: 'Timestamp of the message to un-pin.' })),
  }),
  pins_removeResponse200: t.Object(
    { ok: DefsOkTrueSchema },
    {
      additionalProperties: false,
      title: 'pins.remove schema',
      description: 'Schema for successful response from pins.remove method',
    },
  ),
  pins_removeResponsedefault: t.Object(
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
          'not_pinned',
          'permission_denied',
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'no_permission',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_typ',
          'missing_post_typ',
          'team_added_to_org',
          'invalid_json',
          'json_not_object',
          'request_timeou',
          'upgrade_required',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'pins.remove error schema',
      description: 'Schema for error response from pins.remove method',
    },
  ),
} as const

export type PinsRemoveModel = {
  [k in keyof typeof PinsRemoveModel]: UnwrapSchema<(typeof PinsRemoveModel)[k]>
}

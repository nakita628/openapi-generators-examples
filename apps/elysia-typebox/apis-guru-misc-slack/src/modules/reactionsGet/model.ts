import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsCommentSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
} from '../../components/schemas'

export const ReactionsGetModel = {
  reactions_getQuery: t.Object({
    token: t.String(),
    channel: t.Optional(t.String()),
    file: t.Optional(t.String()),
    file_comment: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    timestamp: t.Optional(t.String()),
  }),
  reactions_getResponse200: t.Object(
    {},
    {
      title: 'reactions.get success schema',
      description: 'Schema for successful response from reactions.get method',
    },
  ),
  reactions_getResponsedefault: t.Object(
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
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'no_permission',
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
      title: 'reactions.get error schema',
      description: 'Schema for error response from reactions.get method',
    },
  ),
} as const

export type ReactionsGetModel = {
  [k in keyof typeof ReactionsGetModel]: UnwrapSchema<(typeof ReactionsGetModel)[k]>
}

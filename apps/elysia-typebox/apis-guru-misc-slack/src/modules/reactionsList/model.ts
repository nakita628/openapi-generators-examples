import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsCommentSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../../components/schemas'

export const ReactionsListModel = {
  reactions_listQuery: t.Object({
    token: t.String(),
    user: t.Optional(t.String()),
    full: t.Optional(t.Boolean()),
    count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  reactions_listResponse200: t.Object(
    {
      items: t.Array(
        t.Array(
          t.Union([
            t.Object(
              {
                channel: DefsChannelSchema,
                message: ObjsMessageSchema,
                type: t.Literal('message'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              { file: ObjsFileSchema, type: t.Literal('file') },
              { additionalProperties: false },
            ),
            t.Object(
              { comment: ObjsCommentSchema, file: ObjsFileSchema, type: t.Literal('file_comment') },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
      ok: DefsOkTrueSchema,
      paging: t.Optional(ObjsPagingSchema),
      response_metadata: t.Optional(ObjsResponseMetadataSchema),
    },
    {
      additionalProperties: false,
      title: 'reactions.list schema',
      description: 'Schema for successful response from reactions.list method',
    },
  ),
  reactions_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'user_not_found',
          'not_authed',
          'invalid_auth',
          'account_inactiv',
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
      title: 'reactions.list error schema',
      description: 'Schema for error response from reactions.list method',
    },
  ),
} as const

export type ReactionsListModel = {
  [k in keyof typeof ReactionsListModel]: UnwrapSchema<(typeof ReactionsListModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsDmIdSchema,
  DefsGroupIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsCommentSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
  ObjsPagingSchema,
} from '../../components/schemas'

export const StarsListModel = {
  stars_listQuery: t.Object({
    token: t.Optional(t.String()),
    count: t.Optional(t.String()),
    page: t.Optional(t.String()),
    cursor: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  stars_listResponse200: t.Object(
    {
      items: t.Array(
        t.Array(
          t.Union([
            t.Object(
              {
                channel: DefsChannelSchema,
                date_create: t.Integer({ maximum: 9007199254740991 }),
                message: ObjsMessageSchema,
                type: t.Literal('message'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                date_create: t.Integer({ maximum: 9007199254740991 }),
                file: ObjsFileSchema,
                type: t.Literal('file'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                comment: ObjsCommentSchema,
                date_create: t.Integer({ maximum: 9007199254740991 }),
                file: ObjsFileSchema,
                type: t.Literal('file_comment'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                channel: DefsChannelSchema,
                date_create: t.Integer({ maximum: 9007199254740991 }),
                type: t.Literal('channel'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                channel: DefsDmIdSchema,
                date_create: t.Integer({ maximum: 9007199254740991 }),
                type: t.Literal('im'),
              },
              { additionalProperties: false },
            ),
            t.Object(
              {
                channel: DefsGroupIdSchema,
                date_create: t.Integer({ maximum: 9007199254740991 }),
                type: t.Literal('group'),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
      ),
      ok: DefsOkTrueSchema,
      paging: t.Optional(ObjsPagingSchema),
    },
    {
      additionalProperties: false,
      title: 'stars.list schema',
      description: 'Schema for successful response from stars.list method',
    },
  ),
  stars_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'token_revoked',
          'no_permission',
          'org_login_required',
          'user_is_bot',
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
      title: 'stars.list error schema',
      description: 'Schema for error response from stars.list method',
    },
  ),
} as const

export type StarsListModel = {
  [k in keyof typeof StarsListModel]: UnwrapSchema<(typeof StarsListModel)[k]>
}

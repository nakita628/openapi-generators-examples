import { t, type UnwrapSchema } from 'elysia'
import {
  DefsChannelSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsFileSchema,
  ObjsMessageSchema,
} from '../../components/schemas'

export const PinsListModel = {
  pins_listQuery: t.Object({ token: t.String(), channel: t.String() }),
  pins_listResponse200: t.Array(
    t.Union([
      t.Object(
        {
          items: t.Array(
            t.Union([
              t.Object(
                {
                  created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  created_by: t.Optional(DefsUserIdSchema),
                  file: t.Optional(ObjsFileSchema),
                  type: t.Optional(t.Literal('file')),
                },
                { additionalProperties: false, title: 'File Pin' },
              ),
              t.Object(
                {
                  channel: t.Optional(DefsChannelSchema),
                  created: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  created_by: t.Optional(DefsUserIdSchema),
                  message: t.Optional(ObjsMessageSchema),
                  type: t.Optional(t.Literal('message')),
                },
                { additionalProperties: false, title: 'Message Pin' },
              ),
            ]),
            { uniqueItems: true },
          ),
          ok: DefsOkTrueSchema,
        },
        { additionalProperties: false },
      ),
      t.Object(
        { count: t.Integer({ maximum: 9007199254740991 }), ok: DefsOkTrueSchema },
        { additionalProperties: false },
      ),
    ]),
    {
      title: 'pins.list success schema',
      description: 'Schema for successful response from pins.list method',
    },
  ),
  pins_listResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'channel_not_found',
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
      title: 'pins.list error schema',
      description: 'Schema for error response from pins.list method',
    },
  ),
} as const

export type PinsListModel = {
  [k in keyof typeof PinsListModel]: UnwrapSchema<(typeof PinsListModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  DefsAppIdSchema,
  DefsBotIdSchema,
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsUserIdSchema,
} from '../../components/schemas'

export const BotsInfoModel = {
  bots_infoQuery: t.Object({ token: t.String(), bot: t.Optional(t.String()) }),
  bots_infoResponse200: t.Object(
    {
      bot: t.Object(
        {
          app_id: DefsAppIdSchema,
          deleted: t.Boolean(),
          icons: t.Object(
            {
              image_36: t.String({ format: 'uri' }),
              image_48: t.String({ format: 'uri' }),
              image_72: t.String({ format: 'uri' }),
            },
            { additionalProperties: false },
          ),
          id: DefsBotIdSchema,
          name: t.String(),
          updated: t.Integer({ maximum: 9007199254740991 }),
          user_id: t.Optional(DefsUserIdSchema),
        },
        { additionalProperties: false },
      ),
      ok: DefsOkTrueSchema,
    },
    {
      additionalProperties: false,
      title: 'bots.info schema',
      description: 'Schema for successful response from bots.info method',
    },
  ),
  bots_infoResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'bot_not_found',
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
      title: 'bots.info error schema',
      description: 'Schema for error response from bots.info method',
    },
  ),
} as const

export type BotsInfoModel = {
  [k in keyof typeof BotsInfoModel]: UnwrapSchema<(typeof BotsInfoModel)[k]>
}

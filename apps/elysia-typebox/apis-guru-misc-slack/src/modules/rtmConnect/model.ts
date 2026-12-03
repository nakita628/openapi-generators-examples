import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'

export const RtmConnectModel = {
  rtm_connectQuery: t.Object({
    token: t.String(),
    batch_presence_aware: t.Optional(t.Boolean()),
    presence_sub: t.Optional(t.Boolean()),
  }),
  rtm_connectResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      self: t.Object({ id: DefsUserIdSchema, name: t.String() }, { additionalProperties: false }),
      team: t.Object(
        { domain: t.String(), id: DefsTeamSchema, name: t.String() },
        { additionalProperties: false },
      ),
      url: t.String({ format: 'uri' }),
    },
    {
      additionalProperties: false,
      title: 'rtm.connect schema',
      description: 'Schema for successful response from rtm.connect method',
    },
  ),
  rtm_connectResponsedefault: t.Object(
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
      title: 'rtm.connect error schema',
      description: 'Schema for error response from rtm.connect method',
    },
  ),
} as const

export type RtmConnectModel = {
  [k in keyof typeof RtmConnectModel]: UnwrapSchema<(typeof RtmConnectModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsTeamProfileFieldSchema,
} from '../../components/schemas'

export const TeamProfileGetModel = {
  team_profile_getQuery: t.Object({ token: t.String(), visibility: t.Optional(t.String()) }),
  team_profile_getResponse200: t.Object(
    {
      ok: DefsOkTrueSchema,
      profile: t.Object(
        { fields: t.Array(ObjsTeamProfileFieldSchema, { uniqueItems: true }) },
        { additionalProperties: false },
      ),
    },
    {
      additionalProperties: false,
      title: 'team.profile.get success schema',
      description: 'Schema for successful response from team.profile.get method',
    },
  ),
  team_profile_getResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'not_authed',
          'invalid_auth',
          'account_inactive',
          'no_permission',
          'user_is_bot',
          'invalid_arg_name',
          'invalid_array_arg',
          'invalid_charset',
          'invalid_form_data',
          'invalid_post_typ',
          'missing_post_type',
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
      title: 'team.profile.get error schema',
      description: 'Schema for error response from team.profile.get method',
    },
  ),
} as const

export type TeamProfileGetModel = {
  [k in keyof typeof TeamProfileGetModel]: UnwrapSchema<(typeof TeamProfileGetModel)[k]>
}

import { t, type UnwrapSchema } from 'elysia'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserSchema } from '../../components/schemas'

export const UsersLookupbyemailModel = {
  users_lookupByEmailQuery: t.Object({ token: t.String(), email: t.String() }),
  users_lookupByEmailResponse200: t.Object(
    { ok: DefsOkTrueSchema, user: ObjsUserSchema },
    {
      title: 'users.lookupByEmail success schema',
      description: 'Schema for successful response from users.lookupByEmail method',
    },
  ),
  users_lookupByEmailResponsedefault: t.Object(
    {
      callstack: t.Optional(
        t.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
      ),
      error: t.UnionEnum(
        [
          'users_not_found',
          'enterprise_is_restricted',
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
          'fatal_error',
        ],
        { default: undefined },
      ),
      ok: DefsOkFalseSchema,
    },
    {
      additionalProperties: false,
      title: 'users.lookupByEmail error schema',
      description: 'Schema for error response from users.lookupByEmail method',
    },
  ),
} as const

export type UsersLookupbyemailModel = {
  [k in keyof typeof UsersLookupbyemailModel]: UnwrapSchema<(typeof UsersLookupbyemailModel)[k]>
}

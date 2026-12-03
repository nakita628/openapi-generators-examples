import { t, type UnwrapSchema } from 'elysia'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  DefsTeamSchema,
  DefsUserIdSchema,
} from '../../components/schemas'

export const UsersIdentityModel = {
  users_identityQuery: t.Object({ token: t.Optional(t.String()) }),
  users_identityResponse200: t.Array(
    t.Union([
      t.Object(
        {
          ok: DefsOkTrueSchema,
          team: t.Object({ id: DefsTeamSchema }, { additionalProperties: false }),
          user: t.Object(
            { id: DefsUserIdSchema, name: t.String() },
            { additionalProperties: false },
          ),
        },
        { additionalProperties: false, description: "Schema for 'identity.basic' scope" },
      ),
      t.Object(
        {
          ok: DefsOkTrueSchema,
          team: t.Object({ id: DefsTeamSchema }, { additionalProperties: false }),
          user: t.Object(
            { email: t.String({ format: 'email' }), id: DefsUserIdSchema, name: t.String() },
            { additionalProperties: false },
          ),
        },
        {
          additionalProperties: false,
          description: "Schema for 'identity.basic,identity.email' scopes",
        },
      ),
      t.Object(
        {
          ok: DefsOkTrueSchema,
          team: t.Object({ id: DefsTeamSchema }, { additionalProperties: false }),
          user: t.Object(
            {
              id: DefsUserIdSchema,
              image_192: t.String({ format: 'url' }),
              image_24: t.String({ format: 'url' }),
              image_32: t.String({ format: 'url' }),
              image_48: t.String({ format: 'url' }),
              image_512: t.String({ format: 'url' }),
              image_72: t.String({ format: 'url' }),
              name: t.String(),
            },
            { additionalProperties: false },
          ),
        },
        {
          additionalProperties: false,
          description: "Schema for 'identity.basic,identity.avatar' scopes",
        },
      ),
      t.Object(
        {
          ok: DefsOkTrueSchema,
          team: t.Object(
            {
              domain: t.String(),
              id: DefsTeamSchema,
              image_102: t.String({ format: 'url' }),
              image_132: t.String({ format: 'url' }),
              image_230: t.String({ format: 'url' }),
              image_34: t.String({ format: 'url' }),
              image_44: t.String({ format: 'url' }),
              image_68: t.String({ format: 'url' }),
              image_88: t.String({ format: 'url' }),
              image_default: t.Boolean(),
              name: t.String(),
            },
            { additionalProperties: false },
          ),
          user: t.Object(
            { id: DefsUserIdSchema, name: t.String() },
            { additionalProperties: false },
          ),
        },
        {
          additionalProperties: false,
          description: "Schema for 'identity.basic,identity.team' scopes",
        },
      ),
    ]),
    {
      title: 'users.identity schema',
      description: 'Schema for successful response from users.identity method',
    },
  ),
  users_identityResponsedefault: t.Object(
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
      title: 'users.identity error schema',
      description: 'Schema for error response from users.identity method',
    },
  ),
} as const

export type UsersIdentityModel = {
  [k in keyof typeof UsersIdentityModel]: UnwrapSchema<(typeof UsersIdentityModel)[k]>
}

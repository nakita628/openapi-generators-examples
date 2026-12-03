import { t, type UnwrapSchema } from 'elysia'
import { UrlSchema } from '../../components/schemas'

export const AuthinfoModel = {
  getAuthinfoResponse200: t.Object({
    api_key_id: t.Optional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description:
          'Reference to the static API key (/api/keys) used to authenticate this request (when auth_method=static_api_key)',
      }),
    ),
    auth_method: t.Optional(
      t.UnionEnum(['user_session', 'internal', 'static_api_key'], {
        description: 'What kind of authentication was used',
        default: undefined,
      }),
    ),
    authenticated: t.Optional(t.Boolean({ description: 'Whether or not you are authenticated' })),
    permissions: t.Optional(
      t.Object({
        mutate: t.Optional(
          t.Boolean({ description: 'Whether or not this session can mutate resources' }),
        ),
      }),
    ),
    url: t.Optional(UrlSchema),
    user_id: t.Optional(
      t.String({
        example: '5b7d6cbd7503c445552a1664',
        description:
          'Reference to the user account (/api/users) used to authenticate this request (when auth_method=user_session)',
      }),
    ),
  }),
} as const

export type AuthinfoModel = {
  [k in keyof typeof AuthinfoModel]: UnwrapSchema<(typeof AuthinfoModel)[k]>
}

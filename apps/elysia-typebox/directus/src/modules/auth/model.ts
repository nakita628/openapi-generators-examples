import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const AuthModel = {
  loginBody: t.Object({
    email: t.String({
      example: 'admin@example.com',
      description: "Email address of the user you're retrieving the access token for.",
    }),
    password: t.String({ example: 'password', description: 'Password of the user.' }),
    mode: t.Optional(
      t.UnionEnum(['json', 'cookie', 'session'], {
        description:
          'Whether to retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        default: 'json',
      }),
    ),
    otp: t.Optional(t.String({ description: "The user's one-time-password (if MFA is enabled)." })),
  }),
  loginResponse200: t.Object({
    data: t.Optional(
      t.Object({
        access_token: t.Optional(t.String({ example: 'eyJhbGciOiJI...' })),
        expires: t.Optional(t.Integer({ maximum: 9007199254740991, example: 900 })),
        refresh_token: t.Optional(t.String({ example: 'yuOJkjdPXMd...' })),
      }),
    ),
  }),
  refreshBody: t.Object({
    refresh_token: t.Optional(
      t.String({
        example: 'eyJ0eXAiOiJKV...',
        description: "JWT access token you want to refresh. This token can't be expired.",
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['json', 'cookie', 'session'], {
        description:
          'Whether to submit and retrieve the refresh token in the JSON response, or in a httpOnly cookie.',
        default: 'json',
      }),
    ),
  }),
  refreshResponse200: t.Object({
    data: t.Optional(
      t.Object({
        access_token: t.Optional(t.String({ example: 'eyJhbGciOiJI...' })),
        expires: t.Optional(t.Integer({ maximum: 9007199254740991, example: 900 })),
        refresh_token: t.Optional(t.String({ example: 'Gy-caJMpmGTA...' })),
      }),
    ),
  }),
  refreshResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  logoutBody: t.Object({
    refresh_token: t.Optional(
      t.String({
        example: 'eyJ0eXAiOiJKV...',
        description:
          "The refresh token to invalidate. If you have the refresh token in a cookie through /auth/login, you don't have to submit it here.",
      }),
    ),
    mode: t.Optional(
      t.UnionEnum(['json', 'cookie', 'session'], {
        description:
          'Whether the refresh token is submitted in the JSON response, or in a httpOnly cookie.',
        default: undefined,
      }),
    ),
  }),
  passwordRequestBody: t.Object({
    email: t.String({
      example: 'admin@example.com',
      description: "Email address of the user you're requesting a reset for.",
    }),
  }),
  passwordRequestResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  passwordResetBody: t.Object({
    token: t.String({
      example: 'eyJ0eXAiOiJKV1Qi...',
      description: 'One-time use JWT token that is used to verify the user.',
    }),
    password: t.String({ example: 'password', description: 'New password for the user.' }),
  }),
  passwordResetResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  oauthResponse200: t.Object({
    public: t.Optional(t.Boolean()),
    data: t.Optional(t.Array(t.String(), { example: ['github', 'facebook'] })),
  }),
  oauthResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
  oauthProviderParams: t.Object({ provider: t.String() }),
  oauthProviderQuery: t.Object({ redirect: t.Optional(t.String()) }),
  oauthProviderResponse200: t.Object({
    public: t.Optional(t.Boolean()),
    data: t.Optional(t.Object({ token: t.Optional(t.String()) })),
  }),
  oauthProviderResponse401: t.Object({ errors: t.Optional(t.Array(ErrorSchema)) }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }

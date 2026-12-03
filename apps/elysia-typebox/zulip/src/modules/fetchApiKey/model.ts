import { t, type UnwrapSchema } from 'elysia'

export const FetchApiKeyModel = {
  fetchApiKeyBody: t.Object({
    username: t.String({
      example: 'iago@zulip.com',
      description:
        'The username to be used for authentication (typically, the email\naddress, but depending on configuration, it could be an LDAP username).\n\nSee the `require_email_format_usernames` parameter documented in\n[GET /server_settings](/api/get-server-settings) for details.\n',
    }),
    password: t.String({
      example: 'abcd1234',
      description:
        "The user's Zulip password (or LDAP password, if LDAP authentication is in use).\n",
    }),
  }),
} as const

export type FetchApiKeyModel = {
  [k in keyof typeof FetchApiKeyModel]: UnwrapSchema<(typeof FetchApiKeyModel)[k]>
}

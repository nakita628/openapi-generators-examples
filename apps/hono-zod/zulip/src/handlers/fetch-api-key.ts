import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const fetchApiKeyHandler = new Hono().post(
  '/fetch_api_key',
  sValidator(
    'form',
    z.object({
      username: z
        .string()
        .meta({
          description:
            'The username to be used for authentication (typically, the email\naddress, but depending on configuration, it could be an LDAP username).\n\nSee the `require_email_format_usernames` parameter documented in\n[GET /server_settings](/api/get-server-settings) for details.\n',
          examples: ['iago@zulip.com'],
        }),
      password: z
        .string()
        .meta({
          description:
            "The user's Zulip password (or LDAP password, if LDAP authentication is in use).\n",
          examples: ['abcd1234'],
        }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

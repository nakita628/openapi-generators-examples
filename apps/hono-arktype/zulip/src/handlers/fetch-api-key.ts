import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const fetchApiKeyHandler = new Hono().post(
  '/fetch_api_key',
  sValidator(
    'form',
    type({
      username: type('string').describe(
        'The username to be used for authentication (typically, the email\naddress, but depending on configuration, it could be an LDAP username).\n\nSee the `require_email_format_usernames` parameter documented in\n[GET /server_settings](/api/get-server-settings) for details.\n',
      ),
      password: type('string').describe(
        "The user's Zulip password (or LDAP password, if LDAP authentication is in use).\n",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

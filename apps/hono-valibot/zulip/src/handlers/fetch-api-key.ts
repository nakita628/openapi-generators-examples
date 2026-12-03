import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const fetchApiKeyHandler = new Hono().post(
  '/fetch_api_key',
  sValidator(
    'form',
    v.object({
      username: v.pipe(
        v.string(),
        v.description(
          'The username to be used for authentication (typically, the email\naddress, but depending on configuration, it could be an LDAP username).\n\nSee the `require_email_format_usernames` parameter documented in\n[GET /server_settings](/api/get-server-settings) for details.\n',
        ),
        v.metadata({ examples: ['iago@zulip.com'] }),
      ),
      password: v.pipe(
        v.string(),
        v.description(
          "The user's Zulip password (or LDAP password, if LDAP authentication is in use).\n",
        ),
        v.metadata({ examples: ['abcd1234'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

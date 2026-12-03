import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const fetchApiKeyHandler = new Hono().post(
  '/fetch_api_key',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        username: Schema.String.annotate({
          description:
            'The username to be used for authentication (typically, the email\naddress, but depending on configuration, it could be an LDAP username).\n\nSee the `require_email_format_usernames` parameter documented in\n[GET /server_settings](/api/get-server-settings) for details.\n',
          jsonSchemaExamples: ['iago@zulip.com'],
        }),
        password: Schema.String.annotate({
          description:
            "The user's Zulip password (or LDAP password, if LDAP authentication is in use).\n",
          jsonSchemaExamples: ['abcd1234'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

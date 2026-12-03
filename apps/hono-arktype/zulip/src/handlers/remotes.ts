import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const remotesHandler = new Hono().post(
  '/remotes/push/e2ee/register',
  sValidator(
    'form',
    type({
      realm_uuid: type('string').describe(
        'The UUID of the realm to which the push device\nbeing registered belongs.\n',
      ),
      token_id: type('string').describe(
        'The `token_id` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468),\nreplacing `push_account_id`.\n',
      ),
      encrypted_push_registration: type('string').describe(
        'The `encrypted_push_registration` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
      ),
      bouncer_public_key: type('string').describe(
        'The `bouncer_public_key` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

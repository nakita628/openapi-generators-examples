import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const remotesHandler = new Hono().post(
  '/remotes/push/e2ee/register',
  sValidator(
    'form',
    v.object({
      realm_uuid: v.pipe(
        v.string(),
        v.description(
          'The UUID of the realm to which the push device\nbeing registered belongs.\n',
        ),
        v.metadata({ examples: ['9aa61d0b-8ce5-488d-8e9e-fedc346e6836'] }),
      ),
      token_id: v.pipe(
        v.string(),
        v.description(
          'The `token_id` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468),\nreplacing `push_account_id`.\n',
        ),
        v.metadata({ examples: ['+wKIhyAx/Eg='] }),
      ),
      encrypted_push_registration: v.pipe(
        v.string(),
        v.description(
          'The `encrypted_push_registration` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
        ),
        v.metadata({ examples: ['encrypted-push-registration-data'] }),
      ),
      bouncer_public_key: v.pipe(
        v.string(),
        v.description(
          'The `bouncer_public_key` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
        ),
        v.metadata({ examples: ['bouncer-public-key'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

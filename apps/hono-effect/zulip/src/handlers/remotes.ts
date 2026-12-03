import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const remotesHandler = new Hono().post(
  '/remotes/push/e2ee/register',
  sValidator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        realm_uuid: Schema.String.annotate({
          description:
            'The UUID of the realm to which the push device\nbeing registered belongs.\n',
          jsonSchemaExamples: ['9aa61d0b-8ce5-488d-8e9e-fedc346e6836'],
        }),
        token_id: Schema.String.annotate({
          description:
            'The `token_id` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468),\nreplacing `push_account_id`.\n',
          jsonSchemaExamples: ['+wKIhyAx/Eg='],
        }),
        encrypted_push_registration: Schema.String.annotate({
          description:
            'The `encrypted_push_registration` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
          jsonSchemaExamples: ['encrypted-push-registration-data'],
        }),
        bouncer_public_key: Schema.String.annotate({
          description:
            'The `bouncer_public_key` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
          jsonSchemaExamples: ['bouncer-public-key'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

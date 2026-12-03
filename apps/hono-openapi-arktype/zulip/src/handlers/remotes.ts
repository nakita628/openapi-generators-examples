import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { CodedErrorSchema, SimpleSuccessResponse } from '../components'

export const remotesHandler = new Hono().post(
  '/remotes/push/e2ee/register',
  describeRoute({
    operationId: 'register-remote-push-device',
    summary: 'Register E2EE push device to bouncer',
    tags: ['mobile'],
    description:
      'Register a push device to bouncer to receive end-to-end encrypted\nmobile push notifications.\n\nSelf-hosted servers use this endpoint to asynchronously register\na push device to the bouncer server after receiving a request from\nthe mobile client to [register E2EE push device](/api/register-push-device).\n\nIt is not meant to be used by mobile clients directly.\n\n**Changes**: New in Zulip 11.0 (feature level 406).\n',
    responses: {
      '200': SimpleSuccessResponse,
      '400': {
        description: 'Bad request.',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when the given `bouncer_public_key` is invalid:\n',
                    ),
                  ),
                ).or(
                  type(CodedErrorSchema).and(
                    type('unknown').describe(
                      'An example JSON response for when the given `encrypted_push_registration` is stale:\n',
                    ),
                  ),
                ),
              ).or(
                type(CodedErrorSchema).and(
                  type('unknown').describe(
                    'An example JSON response for when either the bouncer fails to decrypt\nthe given `encrypted_push_registration` or the decrypted data is invalid:\n',
                  ),
                ),
              ),
            ),
          },
        },
      },
      '403': {
        description: 'Forbidden.\n',
        content: {
          'application/json': {
            schema: resolver(
              type(CodedErrorSchema).and(
                type('unknown').describe(
                  'An example JSON response for when no realm is registered for\nthe authenticated server on the bouncer for the given `realm_uuid`:\n',
                ),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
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

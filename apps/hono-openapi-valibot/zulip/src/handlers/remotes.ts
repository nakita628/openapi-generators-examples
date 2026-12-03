import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.union([
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An example JSON response for when the given `bouncer_public_key` is invalid:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'INVALID_BOUNCER_PUBLIC_KEY',
                          msg: 'Invalid bouncer_public_key',
                          result: 'error',
                        },
                      ],
                    }),
                  ),
                ]),
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An example JSON response for when the given `encrypted_push_registration` is stale:\n',
                    ),
                    v.metadata({
                      examples: [
                        { code: 'REQUEST_EXPIRED', msg: 'Request expired', result: 'error' },
                      ],
                    }),
                  ),
                ]),
                v.intersect([
                  CodedErrorSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An example JSON response for when either the bouncer fails to decrypt\nthe given `encrypted_push_registration` or the decrypted data is invalid:\n',
                    ),
                    v.metadata({
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Invalid encrypted_push_registration',
                          result: 'error',
                        },
                      ],
                    }),
                  ),
                ]),
              ]),
            ),
          },
        },
      },
      '403': {
        description: 'Forbidden.\n',
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                CodedErrorSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'An example JSON response for when no realm is registered for\nthe authenticated server on the bouncer for the given `realm_uuid`:\n',
                  ),
                  v.metadata({
                    examples: [
                      {
                        code: 'MISSING_REMOTE_REALM',
                        msg: 'Organization not registered',
                        result: 'error',
                      },
                    ],
                  }),
                ),
              ]),
            ),
          },
        },
      },
    },
  }),
  validator(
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

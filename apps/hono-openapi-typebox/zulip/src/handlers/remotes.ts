import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CodedErrorSchema, SimpleSuccessResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Union([
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the given `bouncer_public_key` is invalid:\n',
                      examples: [
                        {
                          code: 'INVALID_BOUNCER_PUBLIC_KEY',
                          msg: 'Invalid bouncer_public_key',
                          result: 'error',
                        },
                      ],
                    }),
                  ]),
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when the given `encrypted_push_registration` is stale:\n',
                      examples: [
                        { code: 'REQUEST_EXPIRED', msg: 'Request expired', result: 'error' },
                      ],
                    }),
                  ]),
                  Type.Intersect([
                    CodedErrorSchema,
                    Type.Any({
                      description:
                        'An example JSON response for when either the bouncer fails to decrypt\nthe given `encrypted_push_registration` or the decrypted data is invalid:\n',
                      examples: [
                        {
                          code: 'BAD_REQUEST',
                          msg: 'Invalid encrypted_push_registration',
                          result: 'error',
                        },
                      ],
                    }),
                  ]),
                ]),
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
              toStandardSchemaV1(
                Type.Intersect([
                  CodedErrorSchema,
                  Type.Any({
                    description:
                      'An example JSON response for when no realm is registered for\nthe authenticated server on the bouncer for the given `realm_uuid`:\n',
                    examples: [
                      {
                        code: 'MISSING_REMOTE_REALM',
                        msg: 'Organization not registered',
                        result: 'error',
                      },
                    ],
                  }),
                ]),
              ),
            ),
          },
        },
      },
    },
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        realm_uuid: Type.String({
          description:
            'The UUID of the realm to which the push device\nbeing registered belongs.\n',
          examples: ['9aa61d0b-8ce5-488d-8e9e-fedc346e6836'],
        }),
        token_id: Type.String({
          description:
            'The `token_id` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n\n**Changes**: New in Zulip 12.0 (feature level 468),\nreplacing `push_account_id`.\n',
          examples: ['+wKIhyAx/Eg='],
        }),
        encrypted_push_registration: Type.String({
          description:
            'The `encrypted_push_registration` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
          examples: ['encrypted-push-registration-data'],
        }),
        bouncer_public_key: Type.String({
          description:
            'The `bouncer_public_key` value provided by the mobile client\nto [register E2EE push device](/api/register-push-device).\n',
          examples: ['bouncer-public-key'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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

export const usersSetPhotoHandler = new Hono().post(
  '/users.setPhoto',
  describeRoute({
    description: 'Set the user profile photo',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.setPhoto',
    },
    operationId: 'users_setPhoto',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    ok: DefsOkTrueSchema,
                    profile: Type.Object(
                      {
                        avatar_hash: Type.String({ pattern: '^[0-9a-f]{12}$' }),
                        image_1024: Type.String({ format: 'uri' }),
                        image_192: Type.String({ format: 'uri' }),
                        image_24: Type.String({ format: 'uri' }),
                        image_32: Type.String({ format: 'uri' }),
                        image_48: Type.String({ format: 'uri' }),
                        image_512: Type.String({ format: 'uri' }),
                        image_72: Type.String({ format: 'uri' }),
                        image_original: Type.String({ format: 'uri' }),
                      },
                      { additionalProperties: false },
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from users.setPhoto method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    debug_step: Type.Optional(Type.String({ description: 'possibly DEV/QA only' })),
                    dims: Type.Optional(Type.String({ description: 'possibly DEV/QA only' })),
                    error: Type.Union([
                      Type.Literal('bad_image'),
                      Type.Literal('too_large'),
                      Type.Literal('too_many_frames'),
                      Type.Literal('not_found'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('invalid_arg_name'),
                      Type.Literal('invalid_array_arg'),
                      Type.Literal('invalid_charset'),
                      Type.Literal('invalid_form_data'),
                      Type.Literal('invalid_post_type'),
                      Type.Literal('missing_post_type'),
                      Type.Literal('team_added_to_org'),
                      Type.Literal('invalid_json'),
                      Type.Literal('json_not_object'),
                      Type.Literal('request_timeout'),
                      Type.Literal('upgrade_required'),
                      Type.Literal('fatal_error'),
                    ]),
                    ok: DefsOkFalseSchema,
                    time_ident: Type.Optional(
                      Type.Integer({ description: 'possibly DEV/QA only' }),
                    ),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from users.setPhoto method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users.profile:write'] }],
    tags: ['users'],
  }),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        crop_w: Type.Optional(
          Type.String({ description: 'Width/height of crop box (always square)' }),
        ),
        crop_x: Type.Optional(
          Type.String({ description: 'X coordinate of top-left corner of crop box' }),
        ),
        crop_y: Type.Optional(
          Type.String({ description: 'Y coordinate of top-left corner of crop box' }),
        ),
        image: Type.Optional(
          Type.String({ description: 'File contents via `multipart/form-data`.' }),
        ),
        token: Type.String({
          description: 'Authentication token. Requires scope: `users.profile:write`',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

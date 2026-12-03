import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserProfileSchema } from '../components'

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

export const usersProfileSetHandler = new Hono().post(
  '/users.profile.set',
  describeRoute({
    description: 'Set the profile information for a user.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.profile.set',
    },
    operationId: 'users_profile_set',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  profile: {
                    avatar_hash: 'ge3b51ca72de',
                    display_name: 'spengler',
                    display_name_normalized: 'spengler',
                    email: 'spengler@ghostbusters.example.com',
                    image_192: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    image_24: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    image_32: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    image_48: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    image_512: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    image_72: 'https://.../avatar/e3b51ca72dee4ef87916ae2b9240df50.jpg',
                    real_name: 'Egon Spengler',
                    real_name_normalized: 'Egon Spengler',
                    status_emoji: ':books:',
                    status_expiration: 0,
                    status_text: 'Print is dead',
                    team: 'T012AB3C4',
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    email_pending: Type.Optional(Type.String({ format: 'email' })),
                    ok: DefsOkTrueSchema,
                    profile: ObjsUserProfileSchema,
                    username: Type.String(),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from users.profile.set method',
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
            examples: { response: { value: { error: 'invalid_profile', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('reserved_name'),
                      Type.Literal('invalid_profile'),
                      Type.Literal('profile_set_failed'),
                      Type.Literal('not_admin'),
                      Type.Literal('not_app_admin'),
                      Type.Literal('cannot_update_admin_user'),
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
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from users.profile.set method',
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
    tags: ['users.profile', 'users'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'Name of a single key to set. Usable only if `profile` is not passed.',
          }),
        ),
        profile: Type.Optional(
          Type.String({
            description:
              'Collection of key:value pairs presented as a URL-encoded JSON hash. At most 50 fields may be set. Each field name is limited to 255 characters.',
          }),
        ),
        user: Type.Optional(
          Type.String({
            description:
              'ID of user to change. This argument may only be specified by team admins on paid teams.',
          }),
        ),
        value: Type.Optional(
          Type.String({
            description: 'Value to set a single key to. Usable only if `profile` is not passed.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

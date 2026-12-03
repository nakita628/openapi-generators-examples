import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsUserSchema } from '../components'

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

export const usersLookupByEmailHandler = new Hono().get(
  '/users.lookupByEmail',
  describeRoute({
    description: 'Find a user with an email address.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.lookupByEmail',
    },
    operationId: 'users_lookupByEmail',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  user: {
                    color: '9f69e7',
                    deleted: false,
                    has_2fa: false,
                    id: 'W012A3CDE',
                    is_admin: true,
                    is_app_user: false,
                    is_bot: false,
                    is_owner: false,
                    is_primary_owner: false,
                    is_restricted: false,
                    is_ultra_restricted: false,
                    name: 'spengler',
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
                      status_text: 'Print is dead',
                      team: 'T012AB3C4',
                    },
                    real_name: 'Egon Spengler',
                    team_id: 'T012AB3C4',
                    tz: 'America/Los_Angeles',
                    tz_label: 'Pacific Daylight Time',
                    tz_offset: -25200,
                    updated: 1502138686,
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema, user: ObjsUserSchema },
                  { description: 'Schema for successful response from users.lookupByEmail method' },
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
            examples: { response: { value: { error: 'users_not_found', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('users_not_found'),
                      Type.Literal('enterprise_is_restricted'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('no_permission'),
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
                    description: 'Schema for error response from users.lookupByEmail method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read.email'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ token: Type.String(), email: Type.String() })),
  ),
  (c) => { throw new Error('Not implemented') },
)

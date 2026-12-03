import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DefsOkFalseSchema,
  DefsOkTrueSchema,
  ObjsResponseMetadataSchema,
  ObjsUserSchema,
} from '../components'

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

export const usersListHandler = new Hono().get(
  '/users.list',
  describeRoute({
    description: 'Lists all users in a Slack team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/users.list',
    },
    operationId: 'users_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  cache_ts: 1498777272,
                  members: [
                    {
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
                      real_name: 'spengler',
                      team_id: 'T012AB3C4',
                      tz: 'America/Los_Angeles',
                      tz_label: 'Pacific Daylight Time',
                      tz_offset: -25200,
                      updated: 1502138686,
                    },
                    {
                      color: '9f69e7',
                      deleted: false,
                      has_2fa: false,
                      id: 'W07QCRPA4',
                      is_admin: true,
                      is_bot: false,
                      is_owner: false,
                      is_primary_owner: false,
                      is_restricted: false,
                      is_ultra_restricted: false,
                      name: 'glinda',
                      profile: {
                        avatar_hash: '8fbdd10b41c6',
                        display_name: 'Glinda the Fairly Good',
                        display_name_normalized: 'Glinda the Fairly Good',
                        email: 'glenda@south.oz.coven',
                        first_name: 'Glinda',
                        image_1024: 'https://a.slack-edge.com...png',
                        image_192: 'https://a.slack-edge.com...png',
                        image_24: 'https://a.slack-edge.com...png',
                        image_32: 'https://a.slack-edge.com...png',
                        image_48: 'https://a.slack-edge.com...png',
                        image_512: 'https://a.slack-edge.com...png',
                        image_72: 'https://a.slack-edge.com...png',
                        image_original: 'https://a.slack-edge.com...png',
                        last_name: 'Southgood',
                        phone: '',
                        real_name: 'Glinda Southgood',
                        real_name_normalized: 'Glinda Southgood',
                        skype: '',
                        title: 'Glinda the Good',
                      },
                      real_name: 'Glinda Southgood',
                      team_id: 'T0G9PQBBK',
                      tz: 'America/Los_Angeles',
                      tz_label: 'Pacific Daylight Time',
                      tz_offset: -25200,
                      updated: 1480527098,
                    },
                  ],
                  ok: true,
                  response_metadata: { next_cursor: 'dXNlcjpVMEc5V0ZYTlo=' },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    cache_ts: Type.Integer(),
                    members: Type.Array(ObjsUserSchema, { minItems: 1, uniqueItems: true }),
                    ok: DefsOkTrueSchema,
                    response_metadata: Type.Optional(ObjsResponseMetadataSchema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from users.list method',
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
            examples: { response: { value: { error: 'invalid_cursor', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('limit_required'),
                      Type.Literal('invalid_cursor'),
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
                    description: 'Schema for error response from users.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['users:read'] }],
    tags: ['users'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        cursor: Type.Optional(Type.String()),
        include_locale: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

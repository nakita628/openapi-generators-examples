import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, ObjsSubteamSchema } from '../components'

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

export const usergroupsListHandler = new Hono().get(
  '/usergroups.list',
  describeRoute({
    description: 'List all User Groups for a team',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.list',
    },
    operationId: 'usergroups_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  usergroups: [
                    {
                      auto_type: 'admin',
                      created_by: 'USLACKBOT',
                      date_create: 1446598059,
                      date_delete: 0,
                      date_update: 1446670362,
                      deleted_by: null,
                      description: 'A group of all Administrators on your team.',
                      handle: 'admins',
                      id: 'S0614TZR7',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Team Admins',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'U060RNRCZ',
                      user_count: '2',
                    },
                    {
                      auto_type: 'owner',
                      created_by: 'USLACKBOT',
                      date_create: 1446678371,
                      date_delete: 0,
                      date_update: 1446678371,
                      deleted_by: null,
                      description: 'A group of all Owners on your team.',
                      handle: 'owners',
                      id: 'S06158AV7',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Team Owners',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'USLACKBOT',
                      user_count: '1',
                    },
                    {
                      auto_type: null,
                      created_by: 'U060RNRCZ',
                      date_create: 1446746793,
                      date_delete: 1446748865,
                      date_update: 1446747767,
                      deleted_by: null,
                      description: 'Marketing gurus, PR experts and product advocates.',
                      handle: 'marketing-team',
                      id: 'S0615G0KT',
                      is_external: false,
                      is_usergroup: true,
                      name: 'Marketing Team',
                      prefs: { channels: [], groups: [] },
                      team_id: 'T060RNRCH',
                      updated_by: 'U060RNRCZ',
                      user_count: '0',
                    },
                  ],
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema, usergroups: Type.Array(ObjsSubteamSchema) },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from usergroups.list method',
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
                    error: Type.Union([
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
                      Type.Literal('user_is_bot'),
                      Type.Literal('user_is_restricted'),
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
                      Type.Literal('upgrade_require'),
                      Type.Literal('fatal_error'),
                      Type.Literal('missing_charset'),
                      Type.Literal('superfluous_charset'),
                    ]),
                    ok: DefsOkFalseSchema,
                  },
                  {
                    additionalProperties: false,
                    description: 'Schema for error response from usergroups.list method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['usergroups:read'] }],
    tags: ['usergroups'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        include_users: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        token: Type.String(),
        include_count: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        include_disabled: Type.Optional(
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

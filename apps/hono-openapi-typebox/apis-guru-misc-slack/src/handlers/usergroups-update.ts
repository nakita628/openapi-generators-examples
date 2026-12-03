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

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  describeRoute({
    description: 'Update an existing User Group',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/usergroups.update',
    },
    operationId: 'usergroups_update',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  usergroup: {
                    auto_type: null,
                    created_by: 'U060R4BJ4',
                    date_create: 1447096577,
                    date_delete: 0,
                    date_update: 1447102109,
                    deleted_by: null,
                    description: 'Marketing gurus, PR experts and product advocates.',
                    handle: 'marketing-team',
                    id: 'S0616NG6M',
                    is_external: false,
                    is_usergroup: true,
                    name: 'Marketing Team',
                    prefs: { channels: [], groups: [] },
                    team_id: 'T060R4BHN',
                    updated_by: 'U060R4BJ4',
                    user_count: 1,
                    users: ['U060R4BJ4', 'U060RNRCZ'],
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema, usergroup: ObjsSubteamSchema },
                  {
                    additionalProperties: false,
                    description: 'Schema for successful response from usergroups.update method',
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
                      Type.Literal('permission_denied'),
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
                    description: 'Schema for error response from usergroups.update method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['usergroups:write'] }],
    tags: ['usergroups'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        channels: Type.Optional(
          Type.String({
            description:
              'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
          }),
        ),
        description: Type.Optional(
          Type.String({ description: 'A short description of the User Group.' }),
        ),
        handle: Type.Optional(
          Type.String({
            description: 'A mention handle. Must be unique among channels, users and User Groups.',
          }),
        ),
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
        name: Type.Optional(
          Type.String({
            description: 'A name for the User Group. Must be unique among User Groups.',
          }),
        ),
        usergroup: Type.String({ description: 'The encoded ID of the User Group to update.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

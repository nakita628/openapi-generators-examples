import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../components'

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

export const migrationExchangeHandler = new Hono().get(
  '/migration.exchange',
  describeRoute({
    description: 'For Enterprise Grid workspaces, map local user IDs to global user IDs',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/migration.exchange',
    },
    operationId: 'migration_exchange',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  enterprise_id: 'E1KQTNXE1',
                  invalid_user_ids: ['U21ABZZXX'],
                  ok: true,
                  team_id: 'T1KR7PE1W',
                  user_id_map: {
                    U06UBSUN5: 'W06M56XJM',
                    U06UBSVB3: 'W06PUUDLY',
                    U06UBSVDX: 'W06PUUDMW',
                    U06UEB62U: 'W06PTT6GH',
                    W06UAZ65Q: 'W06UAZ65Q',
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    enterprise_id: Type.String(),
                    invalid_user_ids: Type.Optional(Type.Array(Type.String())),
                    ok: DefsOkTrueSchema,
                    team_id: DefsTeamSchema,
                    user_id_map: Type.Optional(Type.Any()),
                  },
                  { description: 'Schema for successful response from migration.exchange method' },
                ),
              ),
            ),
          },
        },
        description: 'Typical success response when mappings exist for the specified user IDs',
      },
      default: {
        content: {
          'application/json': {
            examples: { response: { value: { error: 'not_enterprise_team', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  {
                    callstack: Type.Optional(
                      Type.String({ description: 'Note: PHP callstack is only visible in dev/qa' }),
                    ),
                    error: Type.Union([
                      Type.Literal('not_enterprise_team'),
                      Type.Literal('too_many_users'),
                      Type.Literal('not_authed'),
                      Type.Literal('invalid_auth'),
                      Type.Literal('account_inactive'),
                      Type.Literal('token_revoked'),
                      Type.Literal('no_permission'),
                      Type.Literal('org_login_required'),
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
                    description: 'Schema for error response from migration.exchange method',
                  },
                ),
              ),
            ),
          },
        },
        description: 'Typical error response when there are no mappings to provide',
      },
    },
    security: [{ slackAuth: ['tokens.basic'] }],
    tags: ['migration'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        token: Type.String(),
        users: Type.String(),
        team_id: Type.Optional(Type.String()),
        to_old: Type.Optional(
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

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const adminUsergroupsListChannelsHandler = new Hono().get(
  '/admin.usergroups.listChannels',
  describeRoute({
    description: 'List the channels linked to an org-level IDP group (user group).',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.usergroups.listChannels',
    },
    operationId: 'admin_usergroups_listChannels',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channels: [
                    { id: 'C024BE91L', name: 'fun', num_members: 34, team_id: 'T024BE911' },
                    { id: 'C024BE91K', name: 'more fun', team_id: 'T024BE912' },
                    {
                      id: 'C024BE91M',
                      is_redacted: true,
                      name: 'public-channel',
                      num_members: 34,
                      team_id: 'T024BE911',
                    },
                    { id: 'C024BE91N', name: 'some more fun', team_id: 'T024BE921' },
                  ],
                  ok: true,
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkTrueSchema },
                  {
                    description:
                      'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
            examples: { response: { value: { error: 'not_an_admin', ok: false } } },
            schema: resolver(
              toStandardSchemaV1(
                Type.Object(
                  { ok: DefsOkFalseSchema },
                  {
                    description:
                      'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                  },
                ),
              ),
            ),
          },
        },
        description:
          'Typical error response if the token provided is not associated with an Org Admin or Owner',
      },
    },
    security: [{ slackAuth: ['admin.usergroups:read'] }],
    tags: ['admin.usergroups', 'admin'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        usergroup_id: Type.String(),
        team_id: Type.Optional(Type.String()),
        include_num_members: Type.Optional(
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
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)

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

export const adminTeamsCreateHandler = new Hono().post(
  '/admin.teams.create',
  describeRoute({
    description: 'Create an Enterprise team.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.create',
    },
    operationId: 'admin_teams_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, team: 'T12345' } } },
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
            examples: { response: { value: { error: 'invalid_auth', ok: false } } },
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
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.teams:write'] }],
    tags: ['admin.teams', 'admin'],
  }),
  validator('header', toStandardSchemaV1(Type.Object({ token: Type.String() }))),
  validator(
    'form',
    toStandardSchemaV1(
      Type.Object({
        team_description: Type.Optional(Type.String({ description: 'Description for the team.' })),
        team_discoverability: Type.Optional(
          Type.String({
            description:
              "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
          }),
        ),
        team_domain: Type.String({ description: 'Team domain (for example, slacksoftballteam).' }),
        team_name: Type.String({ description: 'Team name (for example, Slack Softball Team).' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

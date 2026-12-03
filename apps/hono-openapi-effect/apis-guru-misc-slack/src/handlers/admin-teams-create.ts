import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkTrueSchema }).annotate({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
                }),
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
              Schema.toStandardSchemaV1(
                Schema.Struct({ ok: DefsOkFalseSchema }).annotate({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
  validator('header', Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String }))),
  validator(
    'form',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        team_description: Schema.optionalKey(
          Schema.String.annotate({ description: 'Description for the team.' }),
        ),
        team_discoverability: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
          }),
        ),
        team_domain: Schema.String.annotate({
          description: 'Team domain (for example, slacksoftballteam).',
        }),
        team_name: Schema.String.annotate({
          description: 'Team name (for example, Slack Softball Team).',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)

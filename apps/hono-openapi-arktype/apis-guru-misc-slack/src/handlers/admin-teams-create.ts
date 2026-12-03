import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({ ok: DefsOkTrueSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
              type({ ok: DefsOkFalseSchema, '+': 'delete' }).describe(
                'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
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
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      'team_description?': type('string').describe('Description for the team.'),
      'team_discoverability?': type('string').describe(
        "Who can join the team. A team's discoverability can be `open`, `closed`, `invite_only`, or `unlisted`.",
      ),
      team_domain: type('string').describe('Team domain (for example, slacksoftballteam).'),
      team_name: type('string').describe('Team name (for example, Slack Softball Team).'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

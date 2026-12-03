import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminTeamsListHandler = new Hono().get(
  '/admin.teams.list',
  describeRoute({
    description: 'List all teams on an Enterprise organization',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.teams.list',
    },
    operationId: 'admin_teams_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  ok: true,
                  teams: [
                    {
                      discoverability: 'hidden',
                      id: 'T1234',
                      name: 'My Team',
                      primary_owner: { email: 'bront@slack.com', user_id: 'W1234' },
                      team_url: 'https://subarachnoid.slack.com/',
                    },
                  ],
                },
              },
            },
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
    security: [{ slackAuth: ['admin.teams:read'] }],
    tags: ['admin.teams', 'admin'],
  }),
  validator(
    'query',
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

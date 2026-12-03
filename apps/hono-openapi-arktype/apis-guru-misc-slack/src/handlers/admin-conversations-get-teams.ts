import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const adminConversationsGetTeamsHandler = new Hono().get(
  '/admin.conversations.getTeams',
  describeRoute({
    description:
      'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.getTeams',
    },
    operationId: 'admin_conversations_getTeams',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, teams: ['T1234', 'T5678'] } } },
            schema: resolver(
              type({
                ok: DefsOkTrueSchema,
                'response_metadata?': type({ next_cursor: 'string', '+': 'reject' }),
                team_ids: type(DefsTeamSchema).array(),
                '+': 'reject',
              }).describe('Schema for successful response of admin.conversations.getTeams'),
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
              type({
                error:
                  "'feature_not_enabled' | 'channel_not_found' | 'channel_type_not_supported' | 'unsupported_team_type' | 'restricted_action' | 'could_not_get_teams' | 'invalid_cursor' | 'invalid_limit'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from admin.conversations.getTeams'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator(
    'query',
    type({
      channel_id: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  describeRoute({
    description: 'Disconnect a connected channel from one or more workspaces.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.disconnectShared',
    },
    operationId: 'admin_conversations_disconnectShared',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response of admin.conversations.disconnectShared',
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
              type({
                error:
                  "'feature_not_enabled' | 'not_an_admin' | 'not_an_enterprise' | 'channel_not_found' | 'not_supported' | 'team_not_found' | 'restricted_action' | 'missing_scope' | 'leaving_team_not_in_channel' | 'no_teams_to_disconnect' | 'leaving_team_required' | 'cannot_kick_team' | 'cannot_kick_home_team'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from admin.conversations.disconnectShared'),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:write'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator('header', type({ token: 'string' })),
  validator(
    'form',
    type({
      channel_id: type('string').describe('The channel to be disconnected from some workspaces.'),
      'leaving_team_ids?': type('string').describe(
        'The team to be removed from the channel. Currently only a single team id can be specified.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

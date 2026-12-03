import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsRestrictAccessListGroupsHandler = new Hono().get(
  '/admin.conversations.restrictAccess.listGroups',
  describeRoute({
    description: 'List all IDP Groups linked to a channel',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.restrictAccess.listGroups',
    },
    operationId: 'admin_conversations_restrictAccess_listGroups',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { group_ids: ['YOUR_GROUP_ID'], ok: true } } },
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
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations.restrictAccess', 'admin'],
  }),
  validator('query', type({ token: 'string', channel_id: 'string', 'team_id?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)

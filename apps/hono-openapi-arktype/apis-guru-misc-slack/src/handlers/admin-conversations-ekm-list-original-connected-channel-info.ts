import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsEkmListOriginalConnectedChannelInfoHandler = new Hono().get(
  '/admin.conversations.ekm.listOriginalConnectedChannelInfo',
  describeRoute({
    description:
      'List all disconnected channels—i.e., channels that were once connected to other workspaces and then disconnected—and the corresponding original channel IDs for key revocation with EKM.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.ekm.listOriginalConnectedChannelInfo',
    },
    operationId: 'admin_conversations_ekm_listOriginalConnectedChannelInfo',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  channels: [
                    {
                      id: 'string',
                      internal_team_ids: 'array',
                      original_connected_channel_id: 'string',
                      original_connected_host_id: 'string',
                    },
                  ],
                  ok: true,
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
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations.ekm', 'admin'],
  }),
  validator(
    'query',
    type({
      token: 'string',
      'channel_ids?': 'string',
      'team_ids?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

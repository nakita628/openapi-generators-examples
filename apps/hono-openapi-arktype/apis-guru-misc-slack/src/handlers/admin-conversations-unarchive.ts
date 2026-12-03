import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsUnarchiveHandler = new Hono().post(
  '/admin.conversations.unarchive',
  describeRoute({
    description: 'Unarchive a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.unarchive',
    },
    operationId: 'admin_conversations_unarchive',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response of admin.conversations.unarchive',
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
                  "'feature_not_enabled' | 'channel_not_found' | 'channel_not_archived' | 'channel_type_not_supported' | 'restricted_action' | 'could_not_unarchive_channel' | 'default_org_wide_channel' | 'missing_scope'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from admin.conversations.unarchive'),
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
  validator('form', type({ channel_id: type('string').describe('The channel to unarchive.') })),
  (c) => { throw new Error('Not implemented') },
)

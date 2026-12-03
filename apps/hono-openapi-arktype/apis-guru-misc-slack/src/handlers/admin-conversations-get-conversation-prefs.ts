import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsGetConversationPrefsHandler = new Hono().get(
  '/admin.conversations.getConversationPrefs',
  describeRoute({
    description: 'Get conversation preferences for a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.getConversationPrefs',
    },
    operationId: 'admin_conversations_getConversationPrefs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({
                ok: DefsOkTrueSchema,
                'prefs?': type({
                  'can_thread?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
                  'who_can_post?': type({ 'type?': 'string[]', 'user?': 'string[]' }),
                }),
                '+': 'reject',
              }).describe(
                'Schema for successful response of admin.conversations.getConversationPrefs',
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
                  "'feature_not_enabled' | 'not_an_admin' | 'not_an_enterprise' | 'restricted_action' | 'missing_scope' | 'channel_not_found' | 'channel_type_not_supported' | 'could_not_get_conversation_prefs'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe(
                'Schema for error response from admin.conversations.getConversationPrefs',
              ),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator('query', type({ channel_id: 'string' })),
  validator('header', type({ token: 'string' })),
  (c) => { throw new Error('Not implemented') },
)

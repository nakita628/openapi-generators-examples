import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsSetConversationPrefsHandler = new Hono().post(
  '/admin.conversations.setConversationPrefs',
  describeRoute({
    description: 'Set the posting permissions for a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.setConversationPrefs',
    },
    operationId: 'admin_conversations_setConversationPrefs',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response of admin.conversations.setConversationPrefs',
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
                  "'feature_not_enabled' | 'not_an_admin' | 'channel_not_found' | 'channel_type_not_supported' | 'restricted_action' | 'missing_scope' | 'could_not_set_channel_pref' | 'default_org_wide_channel'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe(
                'Schema for error response from admin.conversations.setConversationPrefs',
              ),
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
      channel_id: type('string').describe('The channel to set the prefs for'),
      prefs: type('string').describe('The prefs for this channel in a stringified JSON format.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

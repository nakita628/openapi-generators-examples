import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  prefs: v.optional(
                    v.partial(
                      v.object({
                        can_thread: v.partial(
                          v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                        ),
                        who_can_post: v.partial(
                          v.object({ type: v.array(v.string()), user: v.array(v.string()) }),
                        ),
                      }),
                    ),
                  ),
                }),
                v.description(
                  'Schema for successful response of admin.conversations.getConversationPrefs',
                ),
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
              v.pipe(
                v.strictObject({
                  error: v.picklist([
                    'feature_not_enabled',
                    'not_an_admin',
                    'not_an_enterprise',
                    'restricted_action',
                    'missing_scope',
                    'channel_not_found',
                    'channel_type_not_supported',
                    'could_not_get_conversation_prefs',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description(
                  'Schema for error response from admin.conversations.getConversationPrefs',
                ),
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
  validator('query', v.object({ channel_id: v.string() })),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

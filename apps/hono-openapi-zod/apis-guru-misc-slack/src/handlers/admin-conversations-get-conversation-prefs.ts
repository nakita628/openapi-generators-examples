import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  prefs: z
                    .object({
                      can_thread: z
                        .object({
                          type: z.array(z.string()).exactOptional(),
                          user: z.array(z.string()).exactOptional(),
                        })
                        .exactOptional(),
                      who_can_post: z
                        .object({
                          type: z.array(z.string()).exactOptional(),
                          user: z.array(z.string()).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Schema for successful response of admin.conversations.getConversationPrefs',
                }),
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
              z
                .strictObject({
                  error: z.enum([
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
                })
                .meta({
                  description:
                    'Schema for error response from admin.conversations.getConversationPrefs',
                }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:read'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator('query', z.object({ channel_id: z.string() })),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsConvertToPrivateHandler = new Hono().post(
  '/admin.conversations.convertToPrivate',
  describeRoute({
    description: 'Convert a public channel to a private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.convertToPrivate',
    },
    operationId: 'admin_conversations_convertToPrivate',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              type({ ok: DefsOkTrueSchema, '+': 'reject' }).describe(
                'Schema for successful response of admin.conversations.convertToPrivate',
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
                  "'feature_not_enabled' | 'restricted_action' | 'name_taken' | 'channel_not_found' | 'channel_type_not_supported' | 'default_org_wide_channel' | 'method_not_supported_for_channel_type' | 'could_not_convert_channel' | 'external_channel_migrating'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from admin.conversations.convertToPrivate'),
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
    type({ channel_id: type('string').describe('The channel to convert to private.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)

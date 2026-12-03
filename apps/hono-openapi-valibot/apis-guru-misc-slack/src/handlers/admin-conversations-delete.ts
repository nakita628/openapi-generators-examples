import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsDeleteHandler = new Hono().post(
  '/admin.conversations.delete',
  describeRoute({
    description: 'Delete a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.delete',
    },
    operationId: 'admin_conversations_delete',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response of admin.conversations.delete'),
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
                    'channel_not_found',
                    'channel_type_not_supported',
                    'default_org_wide_channel',
                    'restricted_action',
                    'could_not_delete_channel',
                    'missing_scope',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from admin.conversations.delete'),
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
  validator('header', v.object({ token: v.string() })),
  validator(
    'form',
    v.object({ channel_id: v.pipe(v.string(), v.description('The channel to delete.')) }),
  ),
  (c) => { throw new Error('Not implemented') },
)

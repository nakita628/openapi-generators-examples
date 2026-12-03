import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsInviteHandler = new Hono().post(
  '/admin.conversations.invite',
  describeRoute({
    description: 'Invite a user to a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.invite',
    },
    operationId: 'admin_conversations_invite',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description('Schema for successful response of admin.conversations.invite'),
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
                v.looseObject({
                  error: v.picklist([
                    'feature_not_enabled',
                    'channel_not_found',
                    'channel_type_not_supported',
                    'default_org_wide_channel',
                    'restricted_action',
                    'user_must_be_admin',
                    'failed_for_some_users',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from admin.conversations.invite'),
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
    v.object({
      channel_id: v.pipe(
        v.string(),
        v.description('The channel that the users will be invited to.'),
      ),
      user_ids: v.pipe(v.string(), v.description('The users to invite.')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsRenameHandler = new Hono().post(
  '/admin.conversations.rename',
  describeRoute({
    description: 'Rename a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.rename',
    },
    operationId: 'admin_conversations_rename',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .strictObject({ ok: DefsOkTrueSchema })
                .meta({
                  description: 'Schema for successful response of admin.conversations.rename',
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
                    'channel_not_found',
                    'channel_type_not_supported',
                    'restricted_action',
                    'could_not_rename_channel',
                    'default_org_wide_channel',
                    'name_taken',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from admin.conversations.rename' }),
            ),
          },
        },
        description: 'Typical error response',
      },
    },
    security: [{ slackAuth: ['admin.conversations:write'] }],
    tags: ['admin.conversations', 'admin'],
  }),
  validator('header', z.object({ token: z.string() })),
  validator(
    'form',
    z.object({
      channel_id: z.string().meta({ description: 'The channel to rename.' }),
      name: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

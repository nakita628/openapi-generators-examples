import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsChannelIdSchema, DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsCreateHandler = new Hono().post(
  '/admin.conversations.create',
  describeRoute({
    description: 'Create a public or private channel-based conversation.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.create',
    },
    operationId: 'admin_conversations_create',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { channel_id: 'C12345', ok: true } } },
            schema: resolver(
              z
                .strictObject({
                  channel_id: DefsChannelIdSchema.exactOptional(),
                  ok: DefsOkTrueSchema,
                })
                .meta({
                  description: 'Schema for successful response of admin.conversations.create',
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
                    'name_taken',
                    'restricted_action',
                    'team_not_found',
                    'invalid_team',
                    'invalid_name',
                    'could_not_create_channel',
                    'team_id_or_org_required',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({ description: 'Schema for error response from admin.conversations.create' }),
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
      description: z
        .string()
        .meta({ description: 'Description of the public or private channel to create.' })
        .exactOptional(),
      is_private: z
        .stringbool()
        .meta({
          description: 'When `true`, creates a private channel instead of a public channel',
        }),
      name: z.string().meta({ description: 'Name of the public or private channel to create.' }),
      org_wide: z
        .stringbool()
        .meta({
          description:
            'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        })
        .exactOptional(),
      team_id: z
        .string()
        .meta({
          description:
            'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

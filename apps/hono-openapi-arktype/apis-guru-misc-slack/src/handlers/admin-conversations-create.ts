import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type({
                'channel_id?': DefsChannelIdSchema,
                ok: DefsOkTrueSchema,
                '+': 'reject',
              }).describe('Schema for successful response of admin.conversations.create'),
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
                  "'feature_not_enabled' | 'name_taken' | 'restricted_action' | 'team_not_found' | 'invalid_team' | 'invalid_name' | 'could_not_create_channel' | 'team_id_or_org_required'",
                ok: DefsOkFalseSchema,
                '+': 'reject',
              }).describe('Schema for error response from admin.conversations.create'),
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
      'description?': type('string').describe(
        'Description of the public or private channel to create.',
      ),
      is_private: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('When `true`, creates a private channel instead of a public channel'),
      name: type('string').describe('Name of the public or private channel to create.'),
      'org_wide?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
        ),
      'team_id?': type('string').describe(
        'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

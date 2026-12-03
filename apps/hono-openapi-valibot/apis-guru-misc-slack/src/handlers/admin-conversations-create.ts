import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.pipe(
                v.strictObject({
                  channel_id: v.optional(DefsChannelIdSchema),
                  ok: DefsOkTrueSchema,
                }),
                v.description('Schema for successful response of admin.conversations.create'),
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
                    'name_taken',
                    'restricted_action',
                    'team_not_found',
                    'invalid_team',
                    'invalid_name',
                    'could_not_create_channel',
                    'team_id_or_org_required',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from admin.conversations.create'),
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
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('Description of the public or private channel to create.'),
        ),
      ),
      is_private: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('When `true`, creates a private channel instead of a public channel'),
      ),
      name: v.pipe(v.string(), v.description('Name of the public or private channel to create.')),
      org_wide: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          v.description(
            'When `true`, the channel will be available org-wide. Note: if the channel is not `org_wide=true`, you must specify a `team_id` for this channel',
          ),
        ),
      ),
      team_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The workspace to create the channel in. Note: this argument is required unless you set `org_wide=true`.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

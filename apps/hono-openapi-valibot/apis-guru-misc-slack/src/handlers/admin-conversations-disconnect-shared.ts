import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsDisconnectSharedHandler = new Hono().post(
  '/admin.conversations.disconnectShared',
  describeRoute({
    description: 'Disconnect a connected channel from one or more workspaces.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.disconnectShared',
    },
    operationId: 'admin_conversations_disconnectShared',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              v.pipe(
                v.strictObject({ ok: DefsOkTrueSchema }),
                v.description(
                  'Schema for successful response of admin.conversations.disconnectShared',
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
                    'channel_not_found',
                    'not_supported',
                    'team_not_found',
                    'restricted_action',
                    'missing_scope',
                    'leaving_team_not_in_channel',
                    'no_teams_to_disconnect',
                    'leaving_team_required',
                    'cannot_kick_team',
                    'cannot_kick_home_team',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description(
                  'Schema for error response from admin.conversations.disconnectShared',
                ),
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
        v.description('The channel to be disconnected from some workspaces.'),
      ),
      leaving_team_ids: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The team to be removed from the channel. Currently only a single team id can be specified.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

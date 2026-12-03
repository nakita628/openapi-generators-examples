import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DefsOkFalseSchema, DefsOkTrueSchema, DefsTeamSchema } from '../components'

export const adminConversationsGetTeamsHandler = new Hono().get(
  '/admin.conversations.getTeams',
  describeRoute({
    description:
      'Get all the workspaces a given public or private channel is connected to within this Enterprise org.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.getTeams',
    },
    operationId: 'admin_conversations_getTeams',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true, teams: ['T1234', 'T5678'] } } },
            schema: resolver(
              v.pipe(
                v.strictObject({
                  ok: DefsOkTrueSchema,
                  response_metadata: v.optional(v.strictObject({ next_cursor: v.string() })),
                  team_ids: v.array(DefsTeamSchema),
                }),
                v.description('Schema for successful response of admin.conversations.getTeams'),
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
                    'channel_not_found',
                    'channel_type_not_supported',
                    'unsupported_team_type',
                    'restricted_action',
                    'could_not_get_teams',
                    'invalid_cursor',
                    'invalid_limit',
                  ]),
                  ok: DefsOkFalseSchema,
                }),
                v.description('Schema for error response from admin.conversations.getTeams'),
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
  validator(
    'query',
    v.object({
      channel_id: v.string(),
      cursor: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  validator('header', v.object({ token: v.string() })),
  (c) => { throw new Error('Not implemented') },
)

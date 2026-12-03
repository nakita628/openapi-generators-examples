import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              z
                .strictObject({
                  ok: DefsOkTrueSchema,
                  response_metadata: z.strictObject({ next_cursor: z.string() }).exactOptional(),
                  team_ids: z.array(DefsTeamSchema),
                })
                .meta({
                  description: 'Schema for successful response of admin.conversations.getTeams',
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
                    'unsupported_team_type',
                    'restricted_action',
                    'could_not_get_teams',
                    'invalid_cursor',
                    'invalid_limit',
                  ]),
                  ok: DefsOkFalseSchema,
                })
                .meta({
                  description: 'Schema for error response from admin.conversations.getTeams',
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
  validator(
    'query',
    z.object({
      channel_id: z.string(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  ),
  validator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

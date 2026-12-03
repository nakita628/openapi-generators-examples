import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DefsOkFalseSchema, DefsOkTrueSchema } from '../components'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  describeRoute({
    description:
      'Set the workspaces in an Enterprise grid org that connect to a public or private channel.',
    externalDocs: {
      description: 'API method documentation',
      url: 'https://api.slack.com/methods/admin.conversations.setTeams',
    },
    operationId: 'admin_conversations_setTeams',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { ok: true } } },
            schema: resolver(
              z
                .looseObject({ ok: DefsOkTrueSchema })
                .meta({
                  description:
                    'This method either only returns a brief _OK_ response or a verbose schema is not available for this method.',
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
                .looseObject({ ok: DefsOkFalseSchema })
                .meta({
                  description:
                    'This method either only returns a brief _not OK_ response or a verbose schema is not available for this method.',
                }),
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
      channel_id: z
        .string()
        .meta({ description: 'The encoded `channel_id` to add or remove to workspaces.' }),
      org_channel: z
        .stringbool()
        .meta({ description: 'True if channel has to be converted to an org channel' })
        .exactOptional(),
      target_team_ids: z
        .string()
        .meta({
          description:
            'A comma-separated list of workspaces to which the channel should be shared. Not required if the channel is being shared org-wide.',
        })
        .exactOptional(),
      team_id: z
        .string()
        .meta({
          description:
            'The workspace to which the channel belongs. Omit this argument if the channel is a cross-workspace shared channel.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

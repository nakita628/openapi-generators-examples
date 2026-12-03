import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsSetTeamsHandler = new Hono().post(
  '/admin.conversations.setTeams',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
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

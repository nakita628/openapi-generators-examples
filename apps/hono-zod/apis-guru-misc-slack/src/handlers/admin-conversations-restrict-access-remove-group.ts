import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminConversationsRestrictAccessRemoveGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.removeGroup',
  sValidator(
    'form',
    z.object({
      channel_id: z.string().meta({ description: 'The channel to remove the linked group from.' }),
      group_id: z
        .string()
        .meta({
          description:
            'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
        }),
      team_id: z
        .string()
        .meta({
          description:
            'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
        }),
      token: z
        .string()
        .meta({ description: 'Authentication token. Requires scope: `admin.conversations:write`' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsRestrictAccessRemoveGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.removeGroup',
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({ description: 'The channel to remove the linked group from.' }),
      group_id: Type.String({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to remove from the private channel.',
      }),
      team_id: Type.String({
        description:
          'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
      }),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.conversations:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

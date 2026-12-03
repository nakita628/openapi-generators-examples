import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminConversationsRestrictAccessAddGroupHandler = new Hono().post(
  '/admin.conversations.restrictAccess.addGroup',
  tbValidator(
    'form',
    Type.Object({
      channel_id: Type.String({ description: 'The channel to link this group to.' }),
      group_id: Type.String({
        description:
          'The [IDP Group](https://slack.com/help/articles/115001435788-Connect-identity-provider-groups-to-your-Enterprise-Grid-org) ID to be an allowlist for the private channel.',
      }),
      team_id: Type.Optional(
        Type.String({
          description:
            'The workspace where the channel exists. This argument is required for channels only tied to one workspace, and optional for channels that are shared across an organization.',
        }),
      ),
      token: Type.String({
        description: 'Authentication token. Requires scope: `admin.conversations:write`',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

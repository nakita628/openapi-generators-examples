import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_ids: Type.String({ description: 'Comma separated string of channel IDs.' }),
      team_id: Type.Optional(
        Type.String({ description: 'The workspace to add default channels in.' }),
      ),
      usergroup_id: Type.String({
        description: 'ID of the IDP group to add default channels for.',
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

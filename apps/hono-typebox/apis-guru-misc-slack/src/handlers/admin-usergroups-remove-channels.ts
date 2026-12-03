import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  tbValidator('header', Type.Object({ token: Type.String() })),
  tbValidator(
    'form',
    Type.Object({
      channel_ids: Type.String({ description: 'Comma-separated string of channel IDs' }),
      usergroup_id: Type.String({ description: 'ID of the IDP Group' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

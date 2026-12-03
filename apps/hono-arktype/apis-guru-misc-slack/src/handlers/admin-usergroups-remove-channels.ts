import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_ids: type('string').describe('Comma-separated string of channel IDs'),
      usergroup_id: type('string').describe('ID of the IDP Group'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

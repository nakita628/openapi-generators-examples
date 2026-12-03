import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  sValidator('header', type({ token: 'string' })),
  sValidator(
    'form',
    type({
      channel_ids: type('string').describe('Comma separated string of channel IDs.'),
      'team_id?': type('string').describe('The workspace to add default channels in.'),
      usergroup_id: type('string').describe('ID of the IDP group to add default channels for.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)

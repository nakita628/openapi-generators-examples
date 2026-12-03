import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminUsergroupsListChannelsHandler = new Hono().get(
  '/admin.usergroups.listChannels',
  sValidator(
    'query',
    z.object({
      usergroup_id: z.string(),
      team_id: z.string().exactOptional(),
      include_num_members: z.stringbool().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ token: z.string() })),
  (c) => { throw new Error('Not implemented') },
)

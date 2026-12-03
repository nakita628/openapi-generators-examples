import { Hono } from 'hono'
import { getAdminUsergroupsListChannelsHandler } from '../routes'

export const adminUsergroupsListChannelsHandler = new Hono().get(
  '/admin.usergroups.listChannels',
  getAdminUsergroupsListChannelsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postAdminUsergroupsAddChannelsHandler } from '../routes'

export const adminUsergroupsAddChannelsHandler = new Hono().post(
  '/admin.usergroups.addChannels',
  postAdminUsergroupsAddChannelsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

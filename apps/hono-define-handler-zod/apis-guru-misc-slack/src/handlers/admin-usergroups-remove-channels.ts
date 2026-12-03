import { Hono } from 'hono'
import { postAdminUsergroupsRemoveChannelsHandler } from '../routes'

export const adminUsergroupsRemoveChannelsHandler = new Hono().post(
  '/admin.usergroups.removeChannels',
  postAdminUsergroupsRemoveChannelsHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

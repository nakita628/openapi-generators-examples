import { Hono } from 'hono'
import { postUsergroupsUsersUpdateHandler } from '../routes'

export const usergroupsUsersUpdateHandler = new Hono().post(
  '/usergroups.users.update',
  postUsergroupsUsersUpdateHandler(async (c, { header, form }) => { throw new Error('Not implemented') }),
)

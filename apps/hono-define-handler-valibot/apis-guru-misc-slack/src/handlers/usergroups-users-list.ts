import { Hono } from 'hono'
import { getUsergroupsUsersListHandler } from '../routes'

export const usergroupsUsersListHandler = new Hono().get(
  '/usergroups.users.list',
  getUsergroupsUsersListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)

import { Hono } from 'hono'
import { postGroupsAddUserHandler } from '../routes'

export const groupsAddUserHandler = new Hono().post(
  '/groups.add_user',
  postGroupsAddUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

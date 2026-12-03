import { Hono } from 'hono'
import { postGroupsRemoveUserHandler } from '../routes'

export const groupsRemoveUserHandler = new Hono().post(
  '/groups.remove_user',
  postGroupsRemoveUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

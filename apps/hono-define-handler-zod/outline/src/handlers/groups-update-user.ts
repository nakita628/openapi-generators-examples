import { Hono } from 'hono'
import { postGroupsUpdateUserHandler } from '../routes'

export const groupsUpdateUserHandler = new Hono().post(
  '/groups.update_user',
  postGroupsUpdateUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)

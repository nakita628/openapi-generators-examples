import { Hono } from 'hono'
import { postGroupsUpdateHandler } from '../routes'

export const groupsUpdateHandler = new Hono().post(
  '/groups.update',
  postGroupsUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
